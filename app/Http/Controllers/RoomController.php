<?php

namespace App\Http\Controllers;

use App\Models\Room;
use App\Models\RoomImage;
use App\Models\ActivityLogs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class RoomController extends Controller
{
    /**
     * Display a listing of the rooms.
     */
    public function index()
    {
        $rooms = Room::with('images')->latest()->get()->map(function ($room) {
            $room->images->transform(function ($image) {
                $image->image_path = asset('storage/' . $image->image_path);
                return $image;
            });
            return $room;
        });

        return response()->json($rooms, 200);
    }

   public function indexShowRoomSlug($slug)
{
    $room = Room::where('slug', $slug)
        ->with(['images'])
        ->firstOrFail();

    return response()->json($room, 200);
}


    /**
     * Store a newly created room in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'room_no'     => 'required|string|max:50|unique:rooms,room_no',
            'description' => 'nullable|string',
            'images.*'    => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Create room
        $room = Room::create($request->only(['title', 'room_no', 'description']));

        $imageCount = 0;
        // Handle images if uploaded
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

        // Create activity log for room creation
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Room Created - ' . $room->title . ' (Room No: ' . $room->room_no . ') - ' . $imageCount . ' images uploaded'
        ]);

        return response()->json([
            'message' => 'Room created successfully',
            'data'    => $room->load('images')
        ], 201);
    }

    /**
     * Store additional images for a room.
     */
    public function imageStore(Request $request)
    {
        $request->validate([
            'images.*' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
            'room_id'  => 'required|exists:rooms,id',
        ]);

        $room = Room::findOrFail($request->room_id);
        $imageCount = 0;

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $path = $image->store('rooms', 'public');
                RoomImage::create([
                    'room_id'    => $request->room_id,
                    'image_path' => $path,
                ]);
                $imageCount++;
            }
        }

        // Create activity log for additional images
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Room Images Added - ' . $room->title . ' (Room No: ' . $room->room_no . ') - ' . $imageCount . ' new images added'
        ]);

        return response()->json([
            'message' => 'Room images added successfully',
        ], 201);
    }

    /**
     * Update the specified room in storage.
     */
    public function update(Request $request, $id)
    {
        $room = Room::findOrFail($id);

        $request->validate([
            'title'       => 'sometimes|required|string|max:255',
            'room_no'     => 'sometimes|required|string|max:50|unique:rooms,room_no,' . $room->id,
            'description' => 'nullable|string',
            'images.*'    => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Store old values for logging
        $oldTitle = $room->title;
        $oldRoomNo = $room->room_no;

        // Update room
        $room->update($request->only(['title', 'room_no', 'description']));

        $imageCount = 0;
        // If new images uploaded, save them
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

        // Create activity log for room update
        $logTitle = 'Room Updated - ' . $oldTitle . ' (Room No: ' . $oldRoomNo . ')';
        
        // Add changes to log
        $changes = [];
        if ($oldTitle !== $room->title) {
            $changes[] = 'Title: ' . $oldTitle . ' → ' . $room->title;
        }
        if ($oldRoomNo !== $room->room_no) {
            $changes[] = 'Room No: ' . $oldRoomNo . ' → ' . $room->room_no;
        }
        if ($imageCount > 0) {
            $changes[] = $imageCount . ' new images added';
        }
        
        if (!empty($changes)) {
            $logTitle .= ' - Changes: ' . implode(', ', $changes);
        }

        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => $logTitle
        ]);

        return response()->json([
            'message' => 'Room updated successfully',
            'data'    => $room->load('images')
        ], 200);
    }

    /**
     * Remove the specified room from storage.
     */
    public function destroy(Request $request, $id)
    {
        $room = Room::findOrFail($id);

        // Store room info for logging before deletion
        $roomTitle = $room->title;
        $roomNo = $room->room_no;
        $imageCount = $room->images->count();

        // Delete associated images from storage + DB
        foreach ($room->images as $image) {
            Storage::disk('public')->delete($image->image_path);
            $image->delete();
        }

        $room->delete();

        // Create activity log for room deletion
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Room Deleted - ' . $roomTitle . ' (Room No: ' . $roomNo . ') - ' . $imageCount . ' images deleted'
        ]);

        return response()->json([
            'message' => 'Room deleted successfully'
        ], 200);
    }

    /**
     * Remove a specific image from a room.
     */
    public function destroyImage(Request $request, $id)
    {
        $image = RoomImage::findOrFail($id);
        $room = $image->room;

        // Store image info for logging before deletion
        $imagePath = $image->image_path;
        $roomTitle = $room->title;
        $roomNo = $room->room_no;

        // Delete image file from storage
        Storage::disk('public')->delete($image->image_path);

        // Delete record from DB
        $image->delete();

        // Create activity log for image deletion
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Room Image Deleted - ' . $roomTitle . ' (Room No: ' . $roomNo . ') - Image: ' . basename($imagePath)
        ]);

        return response()->json([
            'message' => 'Image deleted successfully'
        ], 200);
    }
}