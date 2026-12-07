<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeAboutus extends Model
{
    //

    protected $fillable = [
        'title','description','image'
    ];

    public function sections()
    {
        return $this->hasMany(HomeAboutusSection::class, 'home_aboutus_id');
    }
}
