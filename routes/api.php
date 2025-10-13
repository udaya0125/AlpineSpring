<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RoomController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// Room Slug
Route::get('/ourroom/{slug}', [RoomController::class, 'indexShowRoomSlug']);

// Room
Route::get('/ourroom', [RoomController::class, 'index']);

//About us
Route::get('/ouraboutus', [AboutusController::class, 'index']);

//Testimonial
Route::get('/ourtest', [TestimonialController::class, 'index']);

// Facility
Route::get('/ourfacility', [FacilityController::class, 'index']);