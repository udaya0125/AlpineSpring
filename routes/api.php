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
use App\Http\Controllers\CareerController;
use App\Http\Controllers\CareerFormController;
use App\Http\Controllers\ExperienceController;
use App\Http\Controllers\EventController;


    Route::get('/user', function (Request $request) {
        return $request->user();
    })->middleware('auth:sanctum');

    //********************************************************************* */
    // ------ Room Slug to show the room details ----- / 
    //********************************************************************* */

    Route::get('/ourroom/{slug}', [RoomController::class, 'indexShowRoomSlug']);

    //******************************************************************** */
    // ------ Room to show the room ------ /
    //******************************************************************** */

    Route::get('/ourroom', [RoomController::class, 'index']);

    //******************************************************************** */
    // ------ About us to show the about us details ------ /
    //******************************************************************** */
    
    Route::get('/ouraboutus', [AboutusController::class, 'index']);

    //******************************************************************** */
    // ------ Testimonial to show the testimonial details ------ /
    //******************************************************************** */

    Route::get('/ourtest', [TestimonialController::class, 'index']);

    //******************************************************************** */
    // ------ Facility to show the facility details ------ /
    //******************************************************************** */

    Route::get('/ourfacility', [FacilityController::class, 'index']);

    //******************************************************************** */
    // ------ Gallery to show the gallery details ------ /
    //******************************************************************** */

    Route::get('/ourgallery', [GalleryController::class, 'index']);

    //********************************************************************* */
    // ------ Home to show the home details ------ /
    //********************************************************************* */

    Route::get('/ourhome', [HomeController::class, 'index']);

    //********************************************************************* */
    // ------ Career to show the career details ------ /
    //********************************************************************* */

    Route::get('/ourcareers', [CareerController::class, 'index']);

    //********************************************************************* */
    // ------ Career Form to store the career form details ------ /
    //********************************************************************* */

    Route::post('/ourcareerforms', [CareerFormController::class, 'store']);

    //********************************************************************* */
    // ------ Experience to show the experience details ------ /
    //********************************************************************* */

    Route::get('/ourexperiences', [ExperienceController::class, 'index']);

    //********************************************************************* */
    // ------ Experience Slug to show the experience details ------ /
    //********************************************************************* */

    Route::get('/ourexperiences/{slug}', [ExperienceController::class, 'indexShowExperienceSlug']);

    //********************************************************************* */
    // ------ Event to show the event details ------ /
    //********************************************************************* */

    Route::get('/ourevents', [EventController::class, 'index']);

    //********************************************************************* */
    // ------ Event Slug to show the event details ------ /
    //********************************************************************* */

    Route::get('/ourevents/{slug}', [EventController::class, 'indexShowEventSlug']);
