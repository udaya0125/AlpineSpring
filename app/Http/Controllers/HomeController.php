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
        return response()->json(Home::all());
    }

    /**
     * Store newly uploaded images (one image per record).
     * Expects the files under the `images[]` key.
     */
    public function store(Request $request)
    {
        $request->validate([
            'images'   => 'required|array|min:1',
            'images.*' => 'required|image|mimes:jpg,jpeg,png,gif,webp|max:2048',
        ]);

        $createdHomes = [];

        foreach ($request->file('images') as $image) {
            $path = $image->store('uploads/home', 'public');

            $createdHomes[] = Home::create([
                'image_path' => $path,
            ]);
        }

        ActivityLogs::create([
            'name'       => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title'      => 'Home Images Added - ' . count($createdHomes) . ' image(s)',
        ]);

        return response()->json([
            'message' => 'Images uploaded successfully!',
            'data'    => $createdHomes,
        ], 201);
    }

    /**
     * Replace a single image.
     */
    public function update(Request $request, $id)
    {
        $home = Home::findOrFail($id);

        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,gif,webp|max:2048',
        ]);

        $oldImagePath = $home->image_path;

        // Store the new image first, so a failed upload never deletes the old one
        $newImagePath = $request->file('image')->store('uploads/home', 'public');

        $home->update([
            'image_path' => $newImagePath,
        ]);

        if ($oldImagePath && Storage::disk('public')->exists($oldImagePath)) {
            Storage::disk('public')->delete($oldImagePath);
        }

        ActivityLogs::create([
            'name'       => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title'      => 'Home Image Updated - From: ' . basename($oldImagePath) . ' To: ' . basename($newImagePath),
        ]);

        return response()->json([
            'message' => 'Image updated successfully!',
            'data'    => $home,
        ]);
    }

    /**
     * Remove the image from storage and database.
     */
    public function destroy(Request $request, $id)
    {
        $home = Home::findOrFail($id);

        $imagePath = $home->image_path;

        if ($imagePath && Storage::disk('public')->exists($imagePath)) {
            Storage::disk('public')->delete($imagePath);
        }

        $home->delete();

        ActivityLogs::create([
            'name'       => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title'      => 'Home Image Deleted - ' . basename($imagePath),
        ]);

        return response()->json(['message' => 'Image deleted successfully!']);
    }
}