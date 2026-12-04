<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EventFeature extends Model
{
    //
    protected $fillable = [
        'event_id',
        'feature',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
