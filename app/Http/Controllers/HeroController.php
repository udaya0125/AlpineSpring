<?php

namespace App\Http\Controllers;

use App\Models\Hero;
use App\Models\HeroIcon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class HeroController extends Controller
{
    // INDEX
    public function index()
    {
        $heroes = Hero::with('icons')->latest()->get();

        return response()->json([
            'status' => true,
            'data' => $heroes
        ]);
    }

    // STORE
    public function store(Request $request)
    {
        if (Hero::query()->exists()) {
            return response()->json([
                'status' => false,
                'message' => 'Only one Hero section can be added.'
            ], 422);
        }

        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
            'icons' => 'nullable|array|max:5',
            'icons.*.icon_name' => 'required|string|max:255',
            'icons.*.icon' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
            'icons.*.link' => 'nullable|url|max:255',
        ]);

        DB::beginTransaction();

        try {

            $imagePath = $request->file('image')->store('hero', 'public');

            $hero = Hero::create([
                'image' => $imagePath
            ]);

            if ($request->has('icons')) {
                foreach ($request->input('icons', []) as $index => $icon) {
                    $hero->icons()->create([
                        'icon_name' => $icon['icon_name'],
                        'icon' => $request->file("icons.{$index}.icon")->store('hero/icons', 'public'),
                        'link' => $icon['link'] ?? null,
                    ]);
                }
            }

            DB::commit();

            return response()->json([
                'status' => true,
                'message' => 'Hero created successfully',
                'data' => $hero->load('icons')
            ], 201);

        } catch (\Exception $e) {

            DB::rollBack();

            if (isset($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }

            return response()->json([
                'status' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    // UPDATE
    public function update(Request $request, $id)
    {
        $hero = Hero::with('icons')->findOrFail($id);

        $request->validate([
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'icons' => 'nullable|array|max:5',
            'icons.*.id' => 'nullable|integer',
            'icons.*.icon_name' => 'required|string|max:255',
            'icons.*.icon' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'icons.*.link' => 'nullable|url|max:255',
        ]);

        DB::beginTransaction();

        try {

            if ($request->hasFile('image')) {

                $oldImage = $hero->image;

                $imagePath = $request->file('image')->store('hero', 'public');

                $hero->update([
                    'image' => $imagePath
                ]);

                if ($oldImage) {
                    Storage::disk('public')->delete($oldImage);
                }
            }

            if ($request->boolean('sync_icons')) {

                foreach ($request->input('icons', []) as $index => $icon) {
                    if (empty($icon['id']) && !$request->file("icons.{$index}.icon")) {
                        throw ValidationException::withMessages([
                            "icons.{$index}.icon" => 'An image is required for a new icon.',
                        ]);
                    }
                }

                $submittedIds = collect($request->icons)
                    ->pluck('id')
                    ->filter()
                    ->values()
                    ->toArray();

                // Delete icons removed from the submitted list
                $removedIcons = $hero->icons()->whereNotIn('id', $submittedIds)->get();
                foreach ($removedIcons as $removedIcon) {
                    if ($removedIcon->icon) {
                        Storage::disk('public')->delete($removedIcon->icon);
                    }
                    $removedIcon->delete();
                }

                foreach ($request->input('icons', []) as $index => $icon) {
                    $uploadedIcon = $request->file("icons.{$index}.icon");

                    if (!empty($icon['id'])) {

                        $heroIcon = $hero->icons()
                            ->where('id', $icon['id'])
                            ->first();

                        if ($heroIcon) {
                            $iconData = [
                                'icon_name' => $icon['icon_name'],
                                'link' => $icon['link'] ?? null,
                            ];
                            if ($uploadedIcon) {
                                $newIconPath = $uploadedIcon->store('hero/icons', 'public');
                                if ($heroIcon->icon) {
                                    Storage::disk('public')->delete($heroIcon->icon);
                                }
                                $iconData['icon'] = $newIconPath;
                            }
                            $heroIcon->update($iconData);
                        }

                    } else {

                        $hero->icons()->create([
                            'icon_name' => $icon['icon_name'],
                            'icon' => $uploadedIcon->store('hero/icons', 'public'),
                            'link' => $icon['link'] ?? null,
                        ]);
                    }
                }
            }

            DB::commit();

            return response()->json([
                'status' => true,
                'message' => 'Hero updated successfully',
                'data' => $hero->fresh()->load('icons')
            ]);

        } catch (ValidationException $e) {

            DB::rollBack();
            throw $e;

        } catch (\Exception $e) {

            DB::rollBack();

            return response()->json([
                'status' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    // DELETE
    public function destroy($id)
    {
        $hero = Hero::with('icons')->findOrFail($id);

        DB::beginTransaction();

        try {

            if ($hero->image) {
                Storage::disk('public')->delete($hero->image);
            }

            // Delete related icon files and records.
            foreach ($hero->icons as $icon) {
                if ($icon->icon) {
                    Storage::disk('public')->delete($icon->icon);
                }
                $icon->delete();
            }

            // Delete hero
            $hero->delete();

            DB::commit();

            return response()->json([
                'status' => true,
                'message' => 'Hero deleted successfully'
            ]);

        } catch (\Exception $e) {

            DB::rollBack();

            return response()->json([
                'status' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
