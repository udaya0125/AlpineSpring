<?php

namespace App\Http\Controllers;

use App\Models\Home;
use App\Models\ActivityLogs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HomeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $homes = Home::all();
        return response()->json($homes);
    }

    /**
     * Store a newly uploaded image (one image per record).
     */
    public function store(Request $request)
    {
        $request->validate([
            'images.*' => 'required|image|mimes:jpg,jpeg,png,gif|max:2048', // Match GalleryController
        ]);

        $createdHomes = [];

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $path = $image->store('uploads/home', 'public'); // Match folder structure

                $home = Home::create([
                    'image_path' => $path,
                ]);

                $createdHomes[] = $home;

                // Create activity log for each image uploaded
                ActivityLogs::create([
                    'name' => $request->user() ? $request->user()->name : 'System',
                    'ip_address' => $request->ip(),
                    'title' => 'Home Image Uploaded - ' . basename($path)
                ]);
            }
        }

        return response()->json([
            'message' => 'Images uploaded successfully!',
            'data' => $createdHomes,
        ]);
    }

    /**
     * Update the specified image record (replace single image).
     */
    public function update(Request $request, $id)
    {
        $home = Home::findOrFail($id);

        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,gif|max:2048', // Single image update
        ]);

        // Store old image path for logging
        $oldImagePath = $home->image_path;

        // Delete old image if exists
        if ($home->image_path && Storage::disk('public')->exists($home->image_path)) {
            Storage::disk('public')->delete($home->image_path);
        }

        // Store new image
        $newImagePath = $request->file('image')->store('uploads/home', 'public');

        $home->update([
            'image_path' => $newImagePath,
        ]);

        // Create activity log for image update
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Home Image Updated - From: ' . basename($oldImagePath) . ' To: ' . basename($newImagePath)
        ]);

        return response()->json([
            'message' => 'Image updated successfully!',
            'data' => $home,
        ]);
    }

    /**
     * Remove the specified image from storage and database.
     */
    public function destroy(Request $request, $id)
    {
        $home = Home::findOrFail($id);

        // Store image path for logging before deletion
        $imagePath = $home->image_path;

        // Delete image file from storage
        if ($home->image_path && Storage::disk('public')->exists($home->image_path)) {
            Storage::disk('public')->delete($home->image_path);
        }

        $home->delete();

        // Create activity log for image deletion
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Home Image Deleted - ' . basename($imagePath)
        ]);

        return response()->json(['message' => 'Image deleted successfully!']);
    }
}