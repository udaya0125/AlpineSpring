<?php

namespace App\Http\Controllers;

use App\Models\Career;
use Illuminate\Http\Request;

class CareerController extends Controller
{
    // Display all careers
    public function index()
    {
        $careers = Career::latest()->get();

        return response()->json([
            'status' => true,
            'message' => 'Careers fetched successfully.',
            'data' => $careers
        ], 200);
    }

    // Store a new career
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'experience' => 'required|string|max:255',
            'description' => 'required|string',
            'salary' => 'nullable|string|max:255',
        ]);

        $career = Career::create($validated);

        return response()->json([
            'status' => true,
            'message' => 'Career created successfully.',
            'data' => $career
        ], 201);
    }

    // Update an existing career
    public function update(Request $request, $id)
    {
        $career = Career::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'experience' => 'required|string|max:255',
            'description' => 'required|string',
            'salary' => 'nullable|string|max:255',
        ]);

        $career->update($validated);

        return response()->json([
            'status' => true,
            'message' => 'Career updated successfully.',
            'data' => $career
        ], 200);
    }

    // Delete a career
    public function destroy($id)
    {
        $career = Career::findOrFail($id);

        $career->delete();

        return response()->json([
            'status' => true,
            'message' => 'Career deleted successfully.'
        ], 200);
    }
}
