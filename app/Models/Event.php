<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    //
    protected $fillable = [
        'title',
        'description',
        'hero_image',
        'price',
        'category',
        'capacity',
        'size',
        'duration',
        'slug',
    ];

     public function images()
    {
        return $this->hasMany(EventImage::class);
    }

    public function features()
    {
        return $this->hasMany(EventFeature::class);
    }

    public function amenities()
    {
        return $this->hasMany(EventAmenity::class);
    }
}
