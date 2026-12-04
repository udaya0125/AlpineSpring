<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExperienceImage extends Model
{
    //

    protected $fillable = [
        'experience_id',
        'image',
    ];

    public function experience()
    {
        return $this->belongsTo(Experience::class);
    }
}
