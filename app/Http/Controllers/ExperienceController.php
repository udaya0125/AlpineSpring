<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class ExperienceController extends Controller
{
    // Display all experiences
    public function index()
    {
        $experiences = Experience::with([
            'images',
            'features',
            'amenities'
        ])->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $experiences
        ], 200);
    }

    // Show a single experience by slug
    public function indexShowExperienceSlug($slug)
    {
        $experience = Experience::where('slug', $slug)
            ->with([
                'images',
                'features',
                'amenities'
            ])
            ->firstOrFail();

        return response()->json($experience, 200);
    }

    // Store a new experience
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|alpha_dash|unique:experiences,slug',
            'description' => 'required|string',

            'hero_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',

            'images' => 'nullable|array',
            'images.*' => 'image|mimes:jpg,jpeg,png,webp|max:5120',

            'category' => 'required|string|max:255',
            'capacity' => 'required|string|max:255',

            // Bar and rooftop fields
            'is_bar' => 'sometimes|in:Yes,No',
            'is_roof_top' => 'sometimes|in:Yes,No',

            'features' => 'nullable|array',
            'features.*' => 'required|string|max:255',

            'amenities' => 'nullable|array',
            'amenities.*' => 'required|string|max:255',
        ]);

        return DB::transaction(function () use ($request, $validated) {

            // Upload hero image
            $heroImage = $request->hasFile('hero_image')
                ? $request->file('hero_image')->store('experiences', 'public')
                : null;

            // Create experience
            $experience = Experience::create([
                'title' => $validated['title'],
                'slug' => $validated['slug'],
                'description' => $validated['description'],
                'hero_image' => $heroImage,
                'category' => $validated['category'],
                'capacity' => $validated['capacity'],

                // Default value is No
                'is_bar' => $validated['is_bar'] ?? 'No',
                'is_roof_top' => $validated['is_roof_top'] ?? 'No',
            ]);

            // Upload multiple images
            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $imageFile) {

                    $imagePath = $imageFile->store('experiences', 'public');

                    $experience->images()->create([
                        'image' => $imagePath,
                    ]);
                }
            }

            // Store features
            foreach ($validated['features'] ?? [] as $feature) {
                $experience->features()->create([
                    'feature' => $feature,
                ]);
            }

            // Store amenities
            foreach ($validated['amenities'] ?? [] as $amenity) {
                $experience->amenities()->create([
                    'amenity' => $amenity,
                ]);
            }

            return response()->json([
                'success' => true,
                'message' => 'Experience created successfully.',
                'data' => $experience->load([
                    'images',
                    'features',
                    'amenities'
                ]),
            ], 201);
        });
    }

    // Update an existing experience
    public function update(Request $request, $id)
    {
        $experience = Experience::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',

            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('experiences', 'slug')->ignore($experience->id),
            ],

            'description' => 'sometimes|required|string',

            'hero_image' => 'sometimes|nullable|image|mimes:jpg,jpeg,png,webp|max:5120',

            'images' => 'sometimes|nullable|array',
            'images.*' => 'image|mimes:jpg,jpeg,png,webp|max:5120',

            'delete_images' => 'sometimes|nullable|array',
            'delete_images.*' => 'integer|distinct',

            'category' => 'sometimes|required|string|max:255',
            'capacity' => 'sometimes|required|string|max:255',

            // Bar and rooftop fields
            'is_bar' => 'sometimes|required|in:Yes,No',
            'is_roof_top' => 'sometimes|required|in:Yes,No',

            'features' => 'sometimes|nullable|array',
            'features.*' => 'required|string|max:255',

            'amenities' => 'sometimes|nullable|array',
            'amenities.*' => 'required|string|max:255',
        ]);

        return DB::transaction(function () use ($request, $validated, $experience) {

            $data = collect($validated)->except([
                'features',
                'amenities',
                'hero_image',
                'images',
                'delete_images',
            ])->all();

            // Update hero image
            if ($request->hasFile('hero_image')) {

                $oldHeroImage = $experience->hero_image;

                $data['hero_image'] = $request->file('hero_image')
                    ->store('experiences', 'public');

                if ($oldHeroImage) {
                    Storage::disk('public')->delete($oldHeroImage);
                }
            }

            // Update experience fields
            $experience->update($data);

            // Add new multiple images
            if ($request->hasFile('images')) {

                foreach ($request->file('images') as $imageFile) {

                    $imagePath = $imageFile->store('experiences', 'public');

                    $experience->images()->create([
                        'image' => $imagePath,
                    ]);
                }
            }

            // Delete selected multiple images
            if (!empty($validated['delete_images'])) {

                $imagesToDelete = $experience->images()
                    ->whereIn('id', $validated['delete_images'])
                    ->get();

                foreach ($imagesToDelete as $experienceImage) {

                    Storage::disk('public')->delete($experienceImage->image);

                    $experienceImage->delete();
                }
            }

            // Sync features
            $sync = $request->boolean('sync_relations');

            if ($sync || array_key_exists('features', $validated)) {

                $experience->features()->delete();

                foreach ($validated['features'] ?? [] as $feature) {
                    $experience->features()->create([
                        'feature' => $feature,
                    ]);
                }
            }

            // Sync amenities
            if ($sync || array_key_exists('amenities', $validated)) {

                $experience->amenities()->delete();

                foreach ($validated['amenities'] ?? [] as $amenity) {
                    $experience->amenities()->create([
                        'amenity' => $amenity,
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Experience updated successfully.',
                'data' => $experience->fresh()->load([
                    'images',
                    'features',
                    'amenities'
                ]),
            ], 200);
        });
    }

    // Delete an experience
    public function destroy($id)
    {
        $experience = Experience::with([
            'images',
            'features',
            'amenities'
        ])->findOrFail($id);

        DB::transaction(function () use ($experience) {

            // Delete hero image
            if ($experience->hero_image) {
                Storage::disk('public')->delete($experience->hero_image);
            }

            // Delete all multiple image files
            foreach ($experience->images as $experienceImage) {

                if ($experienceImage->image) {
                    Storage::disk('public')->delete($experienceImage->image);
                }
            }

            // Delete related records
            $experience->images()->delete();
            $experience->features()->delete();
            $experience->amenities()->delete();

            // Delete experience
            $experience->delete();
        });

        return response()->json([
            'success' => true,
            'message' => 'Experience deleted successfully.'
        ], 200);
    }
}
