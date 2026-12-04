<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Room extends Model
{
    protected $fillable = [
        'title','category','description' ,'view','occupancy','size','bed','slug'
    ];

    public function images()
    {
        return $this->hasMany(RoomImage::class);
    }

    public function amenities()
{
    return $this->hasMany(RoomAmenity::class);
}

    // protected static function boot()
    // {
    //     parent::boot();

    //     static::creating(function ($room) {
    //         $room->slug = static::generateUniqueSlug($room->title);
    //     });

    //     static::updating(function ($room) {
    //         if ($room->isDirty('title')) {
    //             $room->slug = static::generateUniqueSlug($room->title, $room->id);
    //         }
    //     });
    // }

    // private static function generateUniqueSlug($title, $ignoreId = null)
    // {
    //     $slug = Str::slug($title);
    //     $originalSlug = $slug;
    //     $count = 1;

    //     // check if slug already exists
    //     while (static::where('slug', $slug)
    //         ->when($ignoreId, fn($query) => $query->where('id', '!=', $ignoreId))
    //         ->exists()) {
    //         $slug = $originalSlug . '-' . $count++;
    //     }

    //     return $slug;
    // }
}
