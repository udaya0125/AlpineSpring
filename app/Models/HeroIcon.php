<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HeroIcon extends Model
{
    //
    protected $fillable = [
        'hero_id',
        'icon_name',
        'icon',
        'link',
    ];

    public function hero()
    {
        return $this->belongsTo(Hero::class);
    }
}
