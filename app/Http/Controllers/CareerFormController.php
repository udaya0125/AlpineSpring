<?php

namespace App\Http\Controllers;

use App\Models\CareerForm;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CareerFormController extends Controller
{
    // Display all career forms
    public function index()
    {
        $careerForms = CareerForm::with('career')
            ->latest()
            ->paginate(10);

        return response()->json($careerForms);
    }

    // Store a new career form
    // public function store(Request $request)
    // {
    //     $validated = $request->validate([
    //         'full_name' => 'required|string|max:255',
    //         'email' => 'required|email|max:255',
    //         'phone_number' => 'required|string|max:20',
    //         'career_id' => 'required|exists:careers,id',
    //         'experience' => 'nullable|string|max:255',
    //         'cover_letter' => 'nullable|string',
    //         'resume' => 'required|file|mimes:pdf,doc,docx|max:5120',
    //     ]);

    //     if ($request->hasFile('resume')) {
    //         $validated['resume'] = $request->file('resume')
    //             ->store('resumes', 'public');
    //     }

    //     $careerForm = CareerForm::create($validated);

    //     return response()->json([
    //         'message' => 'Career application submitted successfully.',
    //         'data' => $careerForm->load('career'),
    //     ], 201);
    // }

       // Store a new career form (public site) - status is always pending
    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone_number' => 'required|string|max:20',
            'career_id' => 'required|exists:careers,id',
            'experience' => 'nullable|string|max:255',
            'cover_letter' => 'nullable|string',
            'resume' => 'required|file|mimes:pdf,doc,docx|max:5120',
        ]);

        if ($request->hasFile('resume')) {
            $validated['resume'] = $request->file('resume')
                ->store('resumes', 'public');
        }

        $validated['status'] = 'pending';

        $careerForm = CareerForm::create($validated);

        return response()->json([
            'message' => 'Career application submitted successfully.',
            'data' => $careerForm->load('career'),
        ], 201);
    }

    // Update an existing career form
    public function update(Request $request, $id)
    {
        $careerForm = CareerForm::findOrFail($id);

        $validated = $request->validate([
            'full_name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|max:255',
            'phone_number' => 'sometimes|required|string|max:20',
            'career_id' => 'sometimes|required|exists:careers,id',
            'experience' => 'nullable|string|max:255',
            'cover_letter' => 'nullable|string',
            'resume' => 'sometimes|file|mimes:pdf,doc,docx|max:5120',
            'status' => 'required|in:pending,accepted,rejected',
        ]);

        if ($request->hasFile('resume')) {
            // Delete the previous resume
            if ($careerForm->resume) {
                Storage::disk('public')->delete($careerForm->resume);
            }

            $validated['resume'] = $request->file('resume')
                ->store('resumes', 'public');
        }

        $careerForm->update($validated);

        return response()->json([
            'message' => 'Career application updated successfully.',
            'data' => $careerForm->fresh()->load('career'),
        ]);
    }

    // Delete a career form
    public function destroy($id)
    {
        $careerForm = CareerForm::findOrFail($id);

        // Delete the associated resume file
        if ($careerForm->resume) {
            Storage::disk('public')->delete($careerForm->resume);
        }

        $careerForm->delete();

        return response()->json([
            'message' => 'Career application deleted successfully.',
        ]);
    }
}