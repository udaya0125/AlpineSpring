<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\ActivityLogs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\JsonResponse;

class UserController extends Controller
{
    /**
     * Display a listing of users.
     */
    public function index()
    {
       

        $users = User::latest()->get();
        // ->map(function ($user) {
        //     if ($user->image) {
        //         $user->image = asset('storage/' . $user->image);
        //     }
        //     return $user;
        // });

        return response()->json($users);
    }

    /**
     * Store a newly created user.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'image'    => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Handle image upload
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('users', 'public');
        }

        $validated['password'] = Hash::make($validated['password']);

        $user = User::create($validated);

        // Log the user creation
        ActivityLogs::create([
            'name' => auth()->user()->name ?? 'System',
            'ip_address' => request()->ip(),
            'title' => "Created new user: {$user->name})"
        ]);

        // For response only: attach full URL
        if ($user->image) {
            $user->image = asset('storage/' . $user->image);
        }

        return response()->json([
            'message' => 'User created successfully.',
            'user'    => $user,
        ], 201);
    }

    /**
     * Update the specified user.
     */
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name'     => 'sometimes|required|string|max:255',
            'email'    => 'sometimes|required|string|email|max:255|unique:users,email,' . $user->id,
            'password' => 'nullable|string|min:8|confirmed',
            'image'    => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Track changes for logging
        $changes = [];
        if (isset($validated['name']) && $validated['name'] !== $user->name) {
            $changes[] = "name: {$user->name} → {$validated['name']}";
        }
        if (isset($validated['email']) && $validated['email'] !== $user->email) {
            $changes[] = "email: {$user->email} → {$validated['email']}";
        }
        if (isset($validated['password'])) {
            $changes[] = "password updated";
        }

        // Handle image replacement
        if ($request->hasFile('image')) {
            $changes[] = "image updated";
            // Delete old image if exists
            if ($user->image && Storage::disk('public')->exists($user->image)) {
                Storage::disk('public')->delete($user->image);
            }
            $validated['image'] = $request->file('image')->store('users', 'public');
        }

        // Handle password
        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        // Log the update action
       
        ActivityLogs::create([
            'name' => auth()->user()->name ?? 'System',
            'ip_address' => request()->ip(),
            'title' => "Updated user: {$user->name}"
        ]);

        // For response only: attach full URL
        // if ($user->image) {
        //     $user->image = asset('storage/' . $user->image);
        // }

        return response()->json([
            'message' => 'User updated successfully.',
            'user'    => $user,
        ]);
    }

    /**
     * Remove the specified user.
     */
    public function destroy($id)
    {
        $user = User::findOrFail($id);

        // Store user info for logging before deletion
        $userName = $user->name;
        $userId = $user->id;

        // Delete image if exists
        if ($user->image && Storage::disk('public')->exists($user->image)) {
            Storage::disk('public')->delete($user->image);
        }

        $user->delete();

        // Log the deletion action
        ActivityLogs::create([
            'name' => auth()->user()->name ?? 'System',
            'ip_address' => request()->ip(),
            'title' => "Deleted user: {$userName})"
        ]);

        return response()->json([
            'message' => 'User deleted successfully.',
        ]);
    }

   
}