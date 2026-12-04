<?php

namespace App\Http\Controllers;

use App\Models\Facility;
use App\Models\ActivityLogs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FacilityController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    // public function index()
    // {
    //     $facilities = Facility::all();
    //     return response()->json($facilities);
    // }

    public function index()
{
    $facilities = Facility::latest()->get(); // created_at DESC
    return response()->json($facilities);
}

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        $data = $validated;

        // Handle image upload - consistent with AboutusController
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('facilities', 'public');
        }

        $facility = Facility::create($data);

        // Create activity log
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Facility Created - ' . $validated['title']
        ]);

        return response()->json([
            'message' => 'Facility created successfully',
            'data' => $facility
        ], 201);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $facility = Facility::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'sometimes|required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        $data = $validated;

        // Handle image upload and delete old image - consistent with AboutusController
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($facility->image && Storage::disk('public')->exists($facility->image)) {
                Storage::disk('public')->delete($facility->image);
            }
            $data['image'] = $request->file('image')->store('facilities', 'public');
        }

        $facility->update($data);

        // Create activity log
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Facility Updated - ' . ($validated['title'] ?? $facility->title)
        ]);

        return response()->json([
            'message' => 'Facility updated successfully',
            'data' => $facility
        ]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(Request $request, $id)
    {
        $facility = Facility::findOrFail($id);

        // Delete associated image if exists - consistent with AboutusController
        if ($facility->image && Storage::disk('public')->exists($facility->image)) {
            Storage::disk('public')->delete($facility->image);
        }

        $facilityTitle = $facility->title; // Store title before deletion
        $facility->delete();

        // Create activity log
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Facility Deleted - ' . $facilityTitle
        ]);

        return response()->json([
            'message' => 'Facility deleted successfully'
        ]);
    }
}