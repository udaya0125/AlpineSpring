<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExperienceFeature extends Model
{
    //
    protected $fillable = [
        'experience_id',
        'feature',
    ];

    public function experience()
    {
        return $this->belongsTo(Experience::class);
    }
}
