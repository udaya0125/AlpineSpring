<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class EventController extends Controller
{
    // Display all events
    public function index()
    {
        $events = Event::with([
            'images',
            'features',
            'amenities',
        ])->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $events,
        ], 200);
    }




    // Show a single event by slug
    public function indexShowEventSlug($slug)
    {
        $event = Event::where('slug', $slug)
            ->with(['images', 'features', 'amenities'])
            ->firstOrFail();

        return response()->json($event, 200);
    }

    // Store a new event
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|alpha_dash|unique:events,slug',
            'description' => 'required|string',
            'hero_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'price' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'capacity' => 'nullable|string|max:255',
            'size' => 'nullable|string|max:255',
            'duration' => 'nullable|string|max:255',

            'images' => 'nullable|array',
            'images.*' => 'image|mimes:jpg,jpeg,png,webp|max:5120',

            'features' => 'nullable|array',
            'features.*' => 'required|string|max:255',

            'amenities' => 'nullable|array',
            'amenities.*' => 'required|string|max:255',
        ]);

        $storedFiles = [];

        try {
            $event = DB::transaction(function () use (
                $request,
                $validated,
                &$storedFiles
            ) {
                // Store the hero image
                $heroImage = null;

                if ($request->hasFile('hero_image')) {
                    $heroImage = $request->file('hero_image')
                        ->store('events', 'public');

                    $storedFiles[] = $heroImage;
                }

                // Create the event
                $event = Event::create([
                    'title' => $validated['title'],
                    'slug' => $validated['slug'],
                    'description' => $validated['description'],
                    'hero_image' => $heroImage,
                    'price' => $validated['price'],
                    'category' => $validated['category'],
                    'capacity' => $validated['capacity'] ?? null,
                    'size' => $validated['size'] ?? null,
                    'duration' => $validated['duration'] ?? null,
                ]);

                // Store multiple images
                foreach ($request->file('images', []) as $image) {
                    $path = $image->store('events', 'public');
                    $storedFiles[] = $path;

                    $event->images()->create([
                        'image' => $path,
                    ]);
                }

                // Store multiple features
                foreach ($validated['features'] ?? [] as $feature) {
                    $event->features()->create([
                        'feature' => $feature,
                    ]);
                }

                // Store multiple amenities
                foreach ($validated['amenities'] ?? [] as $amenity) {
                    $event->amenities()->create([
                        'amenity' => $amenity,
                    ]);
                }

                return $event;
            });

            return response()->json([
                'success' => true,
                'message' => 'Event created successfully.',
                'data' => $event->load([
                    'images',
                    'features',
                    'amenities',
                ]),
            ], 201);

        } catch (\Throwable $e) {
            // Remove uploaded files if database operation fails
            foreach ($storedFiles as $file) {
                Storage::disk('public')->delete($file);
            }

            report($e);

            return response()->json([
                'success' => false,
                'message' => 'Failed to create event.',
            ], 500);
        }
    }

    // Update an existing event
    public function update(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('events', 'slug')->ignore($event->id),
            ],
            'description' => 'sometimes|required|string',
            'hero_image' => 'sometimes|nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'price' => 'sometimes|required|string|max:255',
            'category' => 'sometimes|required|string|max:255',
            'capacity' => 'sometimes|nullable|string|max:255',
            'size' => 'sometimes|nullable|string|max:255',
            'duration' => 'sometimes|nullable|string|max:255',

            'images' => 'sometimes|array',
            'images.*' => 'image|mimes:jpg,jpeg,png,webp|max:5120',

            'features' => 'sometimes|nullable|array',
            'features.*' => 'required|string|max:255',

            'amenities' => 'sometimes|nullable|array',
            'amenities.*' => 'required|string|max:255',

            'sync_relations' => 'sometimes|boolean',
        ]);

        $storedFiles = [];
        $filesToDelete = [];

        try {
            DB::transaction(function () use (
                $request,
                $validated,
                $event,
                &$storedFiles,
                &$filesToDelete
            ) {
                // Separate relationship data and uploaded files
                $data = collect($validated)->except([
                    'images',
                    'features',
                    'amenities',
                    'hero_image',
                    'sync_relations',
                ])->all();

                // Replace hero image when a new image is uploaded
                if ($request->hasFile('hero_image')) {
                    $newHeroImage = $request->file('hero_image')
                        ->store('events', 'public');

                    $storedFiles[] = $newHeroImage;

                    if ($event->hero_image) {
                        $filesToDelete[] = $event->hero_image;
                    }

                    $data['hero_image'] = $newHeroImage;
                }

                $event->update($data);

                // Check whether features/amenities should be synchronized
                $sync = $request->boolean('sync_relations');

                // Replace gallery images only when new files are uploaded
                if ($request->hasFile('images')) {
                    foreach ($event->images as $oldImage) {
                        if ($oldImage->image) {
                            $filesToDelete[] = $oldImage->image;
                        }
                    }

                    $event->images()->delete();

                    foreach ($request->file('images') as $image) {
                        $path = $image->store('events', 'public');
                        $storedFiles[] = $path;

                        $event->images()->create([
                            'image' => $path,
                        ]);
                    }
                }

                // Replace features when supplied or when syncing
                if ($sync || array_key_exists('features', $validated)) {
                    $event->features()->delete();

                    foreach ($validated['features'] ?? [] as $feature) {
                        $event->features()->create([
                            'feature' => $feature,
                        ]);
                    }
                }

                // Replace amenities when supplied or when syncing
                if ($sync || array_key_exists('amenities', $validated)) {
                    $event->amenities()->delete();

                    foreach ($validated['amenities'] ?? [] as $amenity) {
                        $event->amenities()->create([
                            'amenity' => $amenity,
                        ]);
                    }
                }
            });

            // Delete old files after successful database update
            foreach (array_unique($filesToDelete) as $file) {
                Storage::disk('public')->delete($file);
            }

            return response()->json([
                'success' => true,
                'message' => 'Event updated successfully.',
                'data' => $event->fresh()->load([
                    'images',
                    'features',
                    'amenities',
                ]),
            ], 200);

        } catch (\Throwable $e) {
            // Remove newly uploaded files if the update fails
            foreach ($storedFiles as $file) {
                Storage::disk('public')->delete($file);
            }

            report($e);

            return response()->json([
                'success' => false,
                'message' => 'Failed to update event.',
            ], 500);
        }
    }

    // Delete an event
    public function destroy($id)
    {
        $event = Event::with([
            'images',
            'features',
            'amenities',
        ])->findOrFail($id);

        // Collect image paths before deleting database records
        $files = $event->images
            ->pluck('image')
            ->filter()
            ->push($event->hero_image)
            ->filter()
            ->unique()
            ->values()
            ->all();

        DB::transaction(function () use ($event) {
            $event->images()->delete();
            $event->features()->delete();
            $event->amenities()->delete();

            $event->delete();
        });

        // Delete image files from public storage
        foreach ($files as $file) {
            Storage::disk('public')->delete($file);
        }

        return response()->json([
            'success' => true,
            'message' => 'Event deleted successfully.',
        ], 200);
    }
}