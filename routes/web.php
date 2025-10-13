<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\FacilityController;
use App\Http\Controllers\AboutusController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ActivityLogsController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {

    Route::get('/home',function(){
        return Inertia::render('AdminPage/Home');
    });
    Route::get('/ourhome', [HomeController::class, 'index'])->name('ourhome.index');
    Route::post('/ourhome', [HomeController::class, 'store'])->name('ourhome.store');
    Route::put('/ourhome/{id}', [HomeController::class, 'update'])->name('ourhome.update');
    Route::delete('/ourhome/{id}', [HomeController::class, 'destroy'])->name('ourhome.destroy');



    Route::get('/rent',function(){
        return Inertia::render('AdminPage/Rentacar');
    });

    Route::get('/ani',function(){
        return Inertia::render('AdminPage/Animal');
    });


    Route::get('/about-us',function(){
        return Inertia::render('AdminPage/AboutUs');
    });

    Route::get('/ouraboutus', [AboutusController::class, 'index'])->name('ouraboutus.index');
    Route::post('/ouraboutus', [AboutusController::class, 'store'])->name('ouraboutus.store');
    Route::put('/ouraboutus/{id}', [AboutusController::class, 'update'])->name('ouraboutus.update');
    Route::delete('/ouraboutus/{id}', [AboutusController::class, 'destroy'])->name('ouraboutus.destroy');

    Route::get('/gallery',function(){
        return Inertia::render('AdminPage/Gallery');
    });

    Route::get('/ourgallery', [GalleryController::class, 'index'])->name('ourgallery.index');
    Route::post('/ourgallery', [GalleryController::class, 'store'])->name('ourgallery.store');
    Route::delete('/ourgallery/{id}', [GalleryController::class, 'destroy'])->name('ourgallery.destroy');

    Route::get('/testimonial',function(){
        return Inertia::render('AdminPage/Testimonial');
    });

    Route::get('/ourtest', [TestimonialController::class, 'index'])->name('ourtest.index');
    Route::post('/ourtest', [TestimonialController::class, 'store'])->name('ourtest.store');
    Route::put('/ourtest/{id}', [TestimonialController::class, 'update'])->name('ourtest.update');
    Route::delete('/ourtest/{id}', [TestimonialController::class, 'destroy'])->name('ourtest.destroy');

     Route::get('/facility',function(){
        return Inertia::render('AdminPage/Facility');
    });

    Route::get('/ourfacility', [FacilityController::class, 'index'])->name('ourfacility.index');
    Route::post('/ourfacility', [FacilityController::class, 'store'])->name('ourfacility.store');
    Route::put('/ourfacility/{id}', [FacilityController::class, 'update'])->name('ourfacility.update');
    Route::delete('/ourfacility/{id}', [FacilityController::class, 'destroy'])->name('ourfacility.destroy');

     Route::get('/room',function(){
        return Inertia::render('AdminPage/Room');
    });

    Route::get('/ourroom', [RoomController::class, 'index'])->name('ourroom.index');
    Route::post('/ourroom', [RoomController::class, 'store'])->name('ourroom.store');
    Route::put('/ourroom/{id}', [RoomController::class, 'update'])->name('ourroom.update');
    Route::delete('/ourroom/{id}', [RoomController::class, 'destroy'])->name('ourroom.destroy');
    Route::post('/ourrooms/images', [RoomController::class, 'imageStore'])->name('ourrooms.imageStore');
    Route::delete('/ourrooms/images/{id}', [RoomController::class, 'destroyImage'])->name('ourrooms.destroyImage');

    Route::get('/user',function(){
        return Inertia::render('AdminPage/UserManagement');
    });

    Route::get('/ouruser', [UserController::class, 'index'])->name('ouruser.index');      
    Route::post('/ouruser', [UserController::class, 'store'])->name('ouruser.store');     
    Route::put('/ouruser/{id}', [UserController::class, 'update'])->name('ouruser.update'); 
    Route::delete('/ouruser/{id}', [UserController::class, 'destroy'])->name('ouruser.destroy');

    Route::get('/log',function(){
        return Inertia::render('AdminPage/ActivityLog');
    });

    Route::get('/ourlogs', [ActivityLogsController::class, 'index'])->name('ourlogs.index');  

});

require __DIR__.'/auth.php';
