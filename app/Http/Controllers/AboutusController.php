<?php

namespace App\Http\Controllers;

use App\Models\Aboutus;
use App\Models\ActivityLogs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AboutusController extends Controller
{
    // Display all Aboutus records
    public function index()
    {
        $aboutus = Aboutus::all();
        return response()->json($aboutus);
    }

    // Store new Aboutus record
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        // Handle image upload
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('aboutus', 'public');
        }

        $aboutus = Aboutus::create($validated);

        // Create activity log
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System', // Adjust based on your auth system
            'ip_address' => $request->ip(),
            'title' => 'About Us Created - ' . $validated['title']
        ]);

        return response()->json([
            'message' => 'Aboutus created successfully',
            'data'    => $aboutus
        ], 201);
    }

    // Update Aboutus record
    public function update(Request $request, $id)
    {
        $aboutus = Aboutus::findOrFail($id);

        $validated = $request->validate([
            'title'       => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        // Handle image replacement
        if ($request->hasFile('image')) {
            if ($aboutus->image && Storage::disk('public')->exists($aboutus->image)) {
                Storage::disk('public')->delete($aboutus->image);
            }
            $validated['image'] = $request->file('image')->store('aboutus', 'public');
        }

        $aboutus->update($validated);

        // Create activity log
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System', // Adjust based on your auth system
            'ip_address' => $request->ip(),
            'title' => 'About Us Updated - ' . ($validated['title'] ?? $aboutus->title)
        ]);

        return response()->json([
            'message' => 'Aboutus updated successfully',
            'data'    => $aboutus
        ]);
    }

    // Delete Aboutus record
    public function destroy(Request $request, $id)
    {
        $aboutus = Aboutus::findOrFail($id);

        // Delete image if exists
        if ($aboutus->image && Storage::disk('public')->exists($aboutus->image)) {
            Storage::disk('public')->delete($aboutus->image);
        }

        $aboutusTitle = $aboutus->title; // Store title before deletion
        $aboutus->delete();

        // Create activity log
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System', // Adjust based on your auth system
            'ip_address' => $request->ip(),
            'title' => 'About Us Deleted - ' . $aboutusTitle
        ]);

        return response()->json([
            'message' => 'Aboutus deleted successfully'
        ]);
    }
}