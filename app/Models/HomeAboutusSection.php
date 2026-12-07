<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeAboutusSection extends Model
{
    //
    protected $fillable = [
        'home_aboutus_id',
        'title',
        'description',
    ];

    public function homeAboutus()
    {
        return $this->belongsTo(HomeAboutus::class, 'home_aboutus_id');
    }
}
