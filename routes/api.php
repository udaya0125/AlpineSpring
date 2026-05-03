<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\FacilityController;
use App\Http\Controllers\AboutusController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ActivityLogsController;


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


    // Gallery

    Route::get('/ourgallery', [GalleryController::class, 'index']);

    // Home

    Route::get('/ourhome', [HomeController::class, 'index']);