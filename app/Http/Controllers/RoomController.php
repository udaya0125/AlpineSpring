<?php

namespace App\Http\Controllers;

use App\Models\Room;
use App\Models\RoomImage;
use App\Models\RoomAmenity;
use App\Models\ActivityLogs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class RoomController extends Controller
{
    /**
     * Display all rooms.
     */
    public function index()
    {
        $rooms = Room::with([
            'images',
            'amenities'
        ])->latest()->get();

        return response()->json($rooms, 200);
    }

    /**
     * Display a single room using slug.
     */
    public function indexShowRoomSlug($slug)
    {
        $room = Room::where('slug', $slug)
            ->with([
                'images',
                'amenities'
            ])
            ->firstOrFail();

        return response()->json($room, 200);
    }

    /**
     * Store a newly created room.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'category'    => 'required|string|max:255',
            'slug'        => ['required', 'string', 'max:255', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', 'unique:rooms,slug'],
            'description' => 'nullable|string',
            'view'        => 'nullable|string|max:255',
            'occupancy'   => 'nullable|string|max:255',
            'size'        => 'nullable|string|max:255',
            'bed'         => 'nullable|string|max:255',

            'images'      => 'nullable|array',
            'images.*'    => 'image|mimes:jpg,jpeg,png,webp|max:2048',

            'amenities'   => 'nullable|array',
            'amenities.*' => 'required|string|max:255',
        ]);

        DB::beginTransaction();

        try {

            // Create room
            $room = Room::create([
                'title'       => $validated['title'],
                'category'    => $validated['category'],
                'slug'        => $validated['slug'],
                'description' => $validated['description'] ?? null,
                'view'        => $validated['view'] ?? null,
                'occupancy'   => $validated['occupancy'] ?? null,
                'size'        => $validated['size'] ?? null,
                'bed'         => $validated['bed'] ?? null,
            ]);

            // Upload multiple images
            $imageCount = 0;

            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $image) {

                    $path = $image->store('rooms', 'public');

                    RoomImage::create([
                        'room_id'    => $room->id,
                        'image_path' => $path,
                    ]);

                    $imageCount++;
                }
            }

            // Store amenities
            if (!empty($validated['amenities'])) {
                foreach ($validated['amenities'] as $amenity) {
                    RoomAmenity::create([
                        'room_id' => $room->id,
                        'amenity' => $amenity,
                    ]);
                }
            }

            // Activity log
            ActivityLogs::create([
                'name' => $request->user()?->name ?? 'System',
                'ip_address' => $request->ip(),
                'title' => 'Room Created - ' . $room->title .
                    ' - ' . $imageCount . ' images uploaded' .
                    ' - ' . count($validated['amenities'] ?? []) . ' amenities added'
            ]);

            DB::commit();

            return response()->json([
                'message' => 'Room created successfully',
                'data' => $room->load(['images', 'amenities'])
            ], 201);

        } catch (\Exception $e) {

            DB::rollBack();

            return response()->json([
                'message' => 'Failed to create room',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store additional images for a room.
     */
    public function imageStore(Request $request)
    {
        $validated = $request->validate([
            'room_id' => 'required|exists:rooms,id',
            'images' => 'required|array|min:1',
            'images.*' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $room = Room::findOrFail($validated['room_id']);

        $imageCount = 0;

        foreach ($request->file('images') as $image) {

            $path = $image->store('rooms', 'public');

            RoomImage::create([
                'room_id' => $room->id,
                'image_path' => $path,
            ]);

            $imageCount++;
        }

        ActivityLogs::create([
            'name' => $request->user()?->name ?? 'System',
            'ip_address' => $request->ip(),
            'title' => 'Room Images Added - ' . $room->title .
                ' - ' . $imageCount . ' new images added'
        ]);

        return response()->json([
            'message' => 'Room images added successfully',
            'data' => $room->load('images')
        ], 201);
    }

    /**
     * Update the specified room.
     */
    public function update(Request $request, $id)
    {
        $room = Room::findOrFail($id);

        $validated = $request->validate([
            'title'       => 'sometimes|required|string|max:255',
            'category'    => 'sometimes|required|string|max:255',
            'slug'        => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::unique('rooms', 'slug')->ignore($room->id),
            ],
            'description' => 'nullable|string',
            'view'        => 'nullable|string|max:255',
            'occupancy'   => 'nullable|string|max:255',
            'size'        => 'nullable|string|max:255',
            'bed'         => 'nullable|string|max:255',

            'images'      => 'nullable|array',
            'images.*'    => 'image|mimes:jpg,jpeg,png,webp|max:2048',

            'amenities'   => 'sometimes|array',
            'amenities.*' => 'required|string|max:255',
        ]);

        // FormData cannot send an empty array, so the form sends this flag
        // whenever it wants the amenities list replaced (even with none).
        $amenitiesSent = $request->has('amenities_sent')
            || array_key_exists('amenities', $validated);

        DB::beginTransaction();

        try {

            $oldTitle = $room->title;
            $oldSlug = $room->slug;

            // Update room information
            $room->update(collect($validated)->only([
                'title',
                'category',
                'slug',
                'description',
                'view',
                'occupancy',
                'size',
                'bed'
            ])->toArray());

            // Upload additional images
            $imageCount = 0;

            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $image) {

                    $path = $image->store('rooms', 'public');

                    RoomImage::create([
                        'room_id' => $room->id,
                        'image_path' => $path,
                    ]);

                    $imageCount++;
                }
            }

            // Replace existing amenities when supplied
            $amenityList = $validated['amenities'] ?? [];

            if ($amenitiesSent) {

                $room->amenities()->delete();

                foreach ($amenityList as $amenity) {
                    RoomAmenity::create([
                        'room_id' => $room->id,
                        'amenity' => $amenity,
                    ]);
                }
            }

            // Activity log
            $changes = [];

            if ($oldTitle !== $room->title) {
                $changes[] = 'Title: ' . $oldTitle . ' → ' . $room->title;
            }

            if ($oldSlug !== $room->slug) {
                $changes[] = 'Slug: ' . $oldSlug . ' → ' . $room->slug;
            }

            if ($imageCount > 0) {
                $changes[] = $imageCount . ' new images added';
            }

            if ($amenitiesSent) {
                $changes[] = count($amenityList) . ' amenities updated';
            }

            if (!empty($changes)) {
                ActivityLogs::create([
                    'name' => $request->user()?->name ?? 'System',
                    'ip_address' => $request->ip(),
                    'title' => 'Room Updated - ' . $oldTitle .
                        ' - Changes: ' . implode(', ', $changes)
                ]);
            }

            DB::commit();

            return response()->json([
                'message' => 'Room updated successfully',
                'data' => $room->load(['images', 'amenities'])
            ], 200);

        } catch (\Exception $e) {

            DB::rollBack();

            return response()->json([
                'message' => 'Failed to update room',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a room.
     */
    public function destroy(Request $request, $id)
    {
        $room = Room::with(['images', 'amenities'])->findOrFail($id);

        $roomTitle = $room->title;
        $imageCount = $room->images->count();

        DB::beginTransaction();

        try {

            foreach ($room->images as $image) {
                Storage::disk('public')->delete($image->image_path);
                $image->delete();
            }

            $room->amenities()->delete();

            $room->delete();

            ActivityLogs::create([
                'name' => $request->user()?->name ?? 'System',
                'ip_address' => $request->ip(),
                'title' => 'Room Deleted - ' . $roomTitle .
                    ' - ' . $imageCount . ' images deleted'
            ]);

            DB::commit();

            return response()->json([
                'message' => 'Room deleted successfully'
            ], 200);

        } catch (\Exception $e) {

            DB::rollBack();

            return response()->json([
                'message' => 'Failed to delete room',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a specific room image.
     */
    public function destroyImage(Request $request, $id)
    {
        $image = RoomImage::with('room')->findOrFail($id);

        $room = $image->room;

        $imagePath = $image->image_path;
        $roomTitle = $room->title;

        Storage::disk('public')->delete($imagePath);

        $image->delete();

        ActivityLogs::create([
            'name' => $request->user()?->name ?? 'System',
            'ip_address' => $request->ip(),
            'title' => 'Room Image Deleted - ' . $roomTitle .
                ' - Image: ' . basename($imagePath)
        ]);

        return response()->json([
            'message' => 'Image deleted successfully'
        ], 200);
    }
}