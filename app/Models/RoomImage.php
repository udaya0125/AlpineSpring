<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RoomImage extends Model
{
    protected $fillable = [
        'room_id', 'image_path'
    ];

    // Relationship with Room
    public function room()
    {
        return $this->belongsTo(Room::class);
    }
}
