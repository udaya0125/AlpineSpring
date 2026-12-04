<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Experience extends Model
{
    //

    protected $fillable = [
        'title',
        'description',
        'hero_image',
        'category',
        'capacity',
        'is_bar',
        'is_roof_top',
        'slug',
    ];

    /**
     * Get the features for the experience.
     */
    public function features()
    {
        return $this->hasMany(ExperienceFeature::class);
    }

    /**
     * Get the amenities for the experience.
     */

    public function amenities()
    {
        return $this->hasMany(ExperienceAmenity::class);
    }

    /**
     * Get the images for the experience.
     */

    public function images()
    {
        return $this->hasMany(ExperienceImage::class);
    }
}
