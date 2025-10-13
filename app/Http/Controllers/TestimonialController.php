<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use App\Models\ActivityLogs;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    /**
     * Display a listing of the testimonials.
     */
    public function index()
    {
        $testimonials = Testimonial::latest()->get();
        return response()->json($testimonials);
    }

    /**
     * Store a newly created testimonial in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'title'       => 'nullable|string|max:255',
            'description' => 'required|string',
        ]);

        $testimonial = Testimonial::create($validated);

        // Create activity log for testimonial creation
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Testimonial Created - ' . $validated['name'] . ($validated['title'] ? ' (' . $validated['title'] . ')' : '')
        ]);

        return response()->json([
            'message' => 'Testimonial created successfully',
            'data'    => $testimonial
        ], 201);
    }

    /**
     * Update the specified testimonial in storage.
     */
    public function update(Request $request, $id)
    {
        $testimonial = Testimonial::findOrFail($id);

        $validated = $request->validate([
            'name'        => 'sometimes|required|string|max:255',
            'title'       => 'nullable|string|max:255',
            'description' => 'sometimes|required|string',
        ]);

        // Store old values for logging
        $oldName = $testimonial->name;
        $oldTitle = $testimonial->title;

        $testimonial->update($validated);

        // Create activity log for testimonial update
        $logTitle = 'Testimonial Updated - ' . $oldName;
        
        // Track changes
        $changes = [];
        if ($oldName !== $testimonial->name) {
            $changes[] = 'Name: ' . $oldName . ' → ' . $testimonial->name;
        }
        if ($oldTitle !== $testimonial->title) {
            $changes[] = 'Title: ' . ($oldTitle ?: 'None') . ' → ' . ($testimonial->title ?: 'None');
        }
        
        if (!empty($changes)) {
            $logTitle .= ' - Changes: ' . implode(', ', $changes);
        } else {
            $logTitle .= ' - Description updated';
        }

        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => $logTitle
        ]);

        return response()->json([
            'message' => 'Testimonial updated successfully',
            'data'    => $testimonial
        ]);
    }

    /**
     * Remove the specified testimonial from storage.
     */
    public function destroy(Request $request, $id)
    {
        $testimonial = Testimonial::findOrFail($id);

        // Store testimonial info for logging before deletion
        $testimonialName = $testimonial->name;
        $testimonialTitle = $testimonial->title;

        $testimonial->delete();

        // Create activity log for testimonial deletion
        ActivityLogs::create([
            'name' => $request->user() ? $request->user()->name : 'System',
            'ip_address' => $request->ip(),
            'title' => 'Testimonial Deleted - ' . $testimonialName . ($testimonialTitle ? ' (' . $testimonialTitle . ')' : '')
        ]);

        return response()->json([
            'message' => 'Testimonial deleted successfully'
        ]);
    }
}