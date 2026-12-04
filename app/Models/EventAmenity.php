<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EventAmenity extends Model
{
    //
     protected $fillable = [
        'event_id',
        'amenity',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
