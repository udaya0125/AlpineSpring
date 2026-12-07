<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\HomeAboutus;
use App\Models\HomeAboutusSection;
use App\Models\ActivityLogs;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;

class HomeAboutusController extends Controller
{
    //
      // Display all HomeAboutus records
    public function index()
    {
        $aboutus = HomeAboutus::with('sections')->get();
        return response()->json($aboutus);
    }

    // Store new HomeAboutus record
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

        $aboutus = DB::transaction(function () use ($validated) {
            $aboutus = HomeAboutus::create($validated);
            $aboutus->sections()->createMany([
                ['title' => '', 'description' => null],
                ['title' => '', 'description' => null],
                ['title' => '', 'description' => null],
            ]);
            return $aboutus->load('sections');
        });

        // Create activity log
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System', // Adjust based on your auth system
            'ip_address' => $request->ip(),
            'title' => 'Home About Us Created - ' . $validated['title']
        ]);

        return response()->json([
            'message' => 'HomeAboutus created successfully',
            'data'    => $aboutus
        ], 201);
    }

    // Update HomeAboutus record
    public function update(Request $request, $id)
    {
        $aboutus = HomeAboutus::findOrFail($id);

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
            'title' => 'Home About Us Updated - ' . ($validated['title'] ?? $aboutus->title)
        ]);

        return response()->json([
            'message' => 'HomeAboutus updated successfully',
            'data'    => $aboutus
        ]);
    }

    // Update one supporting section without changing the main Home About Us content.
    public function updateSection(Request $request, $id, $sectionId)
    {
        $aboutus = HomeAboutus::findOrFail($id);
        $section = $aboutus->sections()->findOrFail($sectionId);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|nullable|string',
        ]);

        $section->update($validated);

        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Home About Us Section Updated - ' . ($validated['title'] ?? $section->title),
        ]);

        return response()->json([
            'message' => 'Home About Us section updated successfully',
            'data' => $section,
        ]);
    }

    // Add one supporting section at a time, up to three total.
    public function createSections($id)
    {
        $aboutus = HomeAboutus::withCount('sections')->findOrFail($id);

        if ($aboutus->sections_count >= 3) {
            return response()->json([
                'message' => 'Only three Home About Us sections can be added.',
            ], 422);
        }

        $aboutus->sections()->create([
            'title' => '',
            'description' => null,
        ]);

        return response()->json([
            'message' => 'Home About Us section added successfully',
            'data' => $aboutus->load('sections'),
        ]);
    }

    // Delete HomeAboutus record
    public function destroy(Request $request, $id)
    {
        $aboutus = HomeAboutus::findOrFail($id);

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
            'title' => 'Home About Us Deleted - ' . $aboutusTitle
        ]);

        return response()->json([
            'message' => 'HomeAboutus deleted successfully'
        ]);
    }
}
