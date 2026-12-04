<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExperienceAmenity extends Model
{
    //
      protected $fillable = [
        'experience_id',
        'amenity',
    ];

     public function experience()
    {
        return $this->belongsTo(Experience::class);
    }
}
