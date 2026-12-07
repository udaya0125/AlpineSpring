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
use App\Http\Controllers\CareerController;
use App\Http\Controllers\CareerFormController;
use App\Http\Controllers\ExperienceController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\HomeAboutusController;
use App\Http\Controllers\HeroController;

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {

    // *********************************************************** */
    // ------- Dashboard route ------- / 
    // *********************************************************** */

    Route::get('/',function(){
        return Inertia::render('AdminPage/Dashboard');
    });


    // *********************************************************** */
    // ------- Home route ------- /
    // *********************************************************** */


    // Route::get('/home',function(){
    //     return Inertia::render('AdminPage/Home');
    // });

    // ********************************************************************* */
    // ------- Controller routes for HomeController ------- /
    // ********************************************************************* */

    // Route::get('/ourhome', [HomeController::class, 'index'])->name('ourhome.index');
    // Route::post('/ourhome', [HomeController::class, 'store'])->name('ourhome.store');
    // Route::put('/ourhome/{id}', [HomeController::class, 'update'])->name('ourhome.update');
    // Route::delete('/ourhome/{id}', [HomeController::class, 'destroy'])->name('ourhome.destroy');


    // *********************************************************************** */
    // ------- About us route ------- /
    // *********************************************************************** */


    Route::get('/about-us',function(){
        return Inertia::render('AdminPage/AboutUs');
    });



    // ******************************************************************** */
    // ------- Controller routes for AboutusController ------- /
    // ******************************************************************** */

    Route::get('/ouraboutus', [AboutusController::class, 'index'])->name('ouraboutus.index');
    Route::post('/ouraboutus', [AboutusController::class, 'store'])->name('ouraboutus.store');
    Route::put('/ouraboutus/{id}', [AboutusController::class, 'update'])->name('ouraboutus.update');
    Route::delete('/ouraboutus/{id}', [AboutusController::class, 'destroy'])->name('ouraboutus.destroy');


    // ************************************************************************ */
    // ------- Experience route ------- /
    // ************************************************************************ */


    // Route::get('/gallery',function(){
    //     return Inertia::render('AdminPage/Gallery');
    // });

    // ********************************************************************* */
    // ------- Controller routes for GalleryController ------- /
    // ********************************************************************* */

    // Route::get('/ourgallery', [GalleryController::class, 'index'])->name('ourgallery.index');
    // Route::post('/ourgallery', [GalleryController::class, 'store'])->name('ourgallery.store');
    // Route::delete('/ourgallery/{id}', [GalleryController::class, 'destroy'])->name('ourgallery.destroy');

    // ******************************************************************************* */
    // ------- Testimonial route ------- /
    // ******************************************************************************* */


    // Route::get('/testimonial',function(){
    //     return Inertia::render('AdminPage/Testimonial');
    // });

    // ********************************************************************* */
    // ------- Controller routes for TestimonialController ------- /
    // ********************************************************************* */

    // Route::get('/ourtest', [TestimonialController::class, 'index'])->name('ourtest.index');
    // Route::post('/ourtest', [TestimonialController::class, 'store'])->name('ourtest.store');
    // Route::put('/ourtest/{id}', [TestimonialController::class, 'update'])->name('ourtest.update');
    // Route::delete('/ourtest/{id}', [TestimonialController::class, 'destroy'])->name('ourtest.destroy');


    // ******************************************************************************* */   
    // ------- Facility route ------- /
    // ******************************************************************************* */

    // Route::get('/facility',function(){
    //     return Inertia::render('AdminPage/Facility');
    // });

    // ******************************************************************************* */
    // ------- Controller routes for FacilityController ------- /
    // ******************************************************************************* */

    // Route::get('/ourfacility', [FacilityController::class, 'index'])->name('ourfacility.index');
    // Route::post('/ourfacility', [FacilityController::class, 'store'])->name('ourfacility.store');
    // Route::put('/ourfacility/{id}', [FacilityController::class, 'update'])->name('ourfacility.update');
    // Route::delete('/ourfacility/{id}', [FacilityController::class, 'destroy'])->name('ourfacility.destroy');


    // ******************************************************************************** */
    // ------- Room route ------- /
    // ******************************************************************************** */


    Route::get('/room',function(){
        return Inertia::render('AdminPage/Room');
    });
 

    // ******************************************************************************* */
    // ------- Controller routes for RoomController ------- /
    // ******************************************************************************* */

    Route::get('/ourroom', [RoomController::class, 'index'])->name('ourroom.index');
    Route::post('/ourroom', [RoomController::class, 'store'])->name('ourroom.store');
    Route::put('/ourroom/{id}', [RoomController::class, 'update'])->name('ourroom.update');
    Route::delete('/ourroom/{id}', [RoomController::class, 'destroy'])->name('ourroom.destroy');
    Route::post('/ourrooms/images', [RoomController::class, 'imageStore'])->name('ourrooms.imageStore');
    Route::delete('/ourrooms/images/{id}', [RoomController::class, 'destroyImage'])->name('ourrooms.destroyImage');



    // ******************************************************************************* */
    // ------- User route ------- /
    // ******************************************************************************* */


    Route::get('/user',function(){
        return Inertia::render('AdminPage/UserManagement');
    });

    // ******************************************************************************* */
    // ------- Controller routes for UserController ------- /
    // ******************************************************************************* */

    Route::get('/ouruser', [UserController::class, 'index'])->name('ouruser.index');      
    Route::post('/ouruser', [UserController::class, 'store'])->name('ouruser.store');     
    Route::put('/ouruser/{id}', [UserController::class, 'update'])->name('ouruser.update'); 
    Route::delete('/ouruser/{id}', [UserController::class, 'destroy'])->name('ouruser.destroy');


    // ******************************************************************************* */
    // ------- Activity Log route ------- /
    // ******************************************************************************* */


    Route::get('/log',function(){
        return Inertia::render('AdminPage/ActivityLog');
    });

    // ******************************************************************************* */
    // ------- Controller routes for ActivityLogsController ------- /
    // ******************************************************************************* */


    Route::get('/ourlogs', [ActivityLogsController::class, 'index'])->name('ourlogs.index');  

    // ******************************************************************************* */
    // ------- Career route ------- /
    // ******************************************************************************* */

    Route::get('/carrers',function(){
        return Inertia::render('AdminPage/Careers');
    });

    // ******************************************************************************* */
    // ------- Controller routes for CareerController ------- /
    // ******************************************************************************* */

        
    Route::get('/ourcareers', [CareerController::class, 'index'])->name('ourcareers.index');
    Route::post('/ourcareers', [CareerController::class, 'store'])->name('ourcareers.store');
    Route::put('/ourcareers/{id}', [CareerController::class, 'update'])->name('ourcareers.update');
    Route::delete('/ourcareers/{id}', [CareerController::class, 'destroy'])->name('ourcareers.destroy');



    // ******************************************************************************* */
    // ------- Career Form route ------- /
    // ******************************************************************************* */

    Route::get('/carrers-form',function(){
        return Inertia::render('AdminPage/CareersForm');
    });

    // ******************************************************************************* */
    // ------- Controller routes for CareerFormController ------- /
    // ******************************************************************************* */


    Route::get('/ourcareerforms', [CareerFormController::class, 'index'])->name('ourcareerforms.index');
    Route::post('/ourcareerforms', [CareerFormController::class, 'store'])->name('ourcareerforms.store');
    Route::put('/ourcareerforms/{id}', [CareerFormController::class, 'update'])->name('ourcareerforms.update');
    Route::put('/ourcareerforms/{id}', [CareerFormController::class, 'update'])->name('ourcareerforms.update');
    Route::delete('/ourcareerforms/{id}', [CareerFormController::class, 'destroy'])->name('ourcareerforms.destroy');



    // ******************************************************************************* */
    // ------- Experience route ------- /
    // ******************************************************************************* */


    Route::get('/experiences',function(){
        return Inertia::render('AdminPage/Experience');
    });

    // ******************************************************************************* */
    // ------- Controller routes for ExperienceController ------- /
    // ******************************************************************************* */

    Route::get('/ourexperiences', [ExperienceController::class, 'index'])->name('ourexperiences.index');
    Route::post('/ourexperiences', [ExperienceController::class, 'store'])->name('ourexperiences.store');
    Route::put('/ourexperiences/{id}', [ExperienceController::class, 'update'])->name('ourexperiences.update');
    Route::delete('/ourexperiences/{id}', [ExperienceController::class, 'destroy'])->name('ourexperiences.destroy');



    // ******************************************************************************* */
    // ------- Event route ------- /
    // ******************************************************************************* */

    Route::get('/events-and-conferences',function(){
        return Inertia::render('AdminPage/Event');
    }); 

    // ******************************************************************************* */
    // ------- Controller routes for EventController ------- /
    // ******************************************************************************* */

    Route::get('/ourevents', [EventController::class, 'index'])->name('ourevents.index');
    Route::post('/ourevents', [EventController::class, 'store'])->name('ourevents.store');
    Route::put('/ourevents/{id}', [EventController::class, 'update'])->name('ourevents.update');
    Route::delete('/ourevents/{id}', [EventController::class, 'destroy'])->name('ourevents.destroy');



    // ******************************************************************************* */
    // ------- HomeAbout Us route ------- /
    // ******************************************************************************* */

    Route::get('/home-about-us',function(){
        return Inertia::render('AdminPage/HomePage');
    });



    // ******************************************************************** */
    // ------- Controller routes for AboutusController ------- /
    // ******************************************************************** */

    Route::get('/ourhomeaboutus', [HomeAboutusController::class, 'index'])->name('ourhomeaboutus.index');
    Route::post('/ourhomeaboutus', [HomeAboutusController::class, 'store'])->name('ourhomeaboutus.store');
    Route::post('/ourhomeaboutus/{id}/sections', [HomeAboutusController::class, 'createSections'])->name('ourhomeaboutus.sections.store');
    Route::put('/ourhomeaboutus/{id}', [HomeAboutusController::class, 'update'])->name('ourhomeaboutus.update');
    Route::put('/ourhomeaboutus/{id}/sections/{sectionId}', [HomeAboutusController::class, 'updateSection'])->name('ourhomeaboutus.sections.update');
    Route::delete('/ourhomeaboutus/{id}', [HomeAboutusController::class, 'destroy'])->name('ourhomeaboutus.destroy');



    // ******************************************************************************* */
    // ------- Controller routes for HeroController ------- /
    // ******************************************************************************* */

    Route::get('/ourheroes', [HeroController::class, 'index'])->name('ourheroes.index');
    Route::post('/ourheroes', [HeroController::class, 'store'])->name('ourheroes.store');
    Route::put('/ourheroes/{id}', [HeroController::class, 'update'])->name('ourheroes.update');
    Route::delete('/ourheroes/{id}', [HeroController::class, 'destroy'])->name('ourheroes.destroy');
});

require __DIR__.'/auth.php';
