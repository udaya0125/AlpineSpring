<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CareerForm extends Model
{
    //
    protected $fillable = [
        'full_name',
        'email',
        'phone_number',
        'career_id',
        'experience',
        'cover_letter',
        'resume', 
        'status'       
    ];

    protected $attributes = [
        'status' => 'pending',
    ];

    public function career()
    {
        return $this->belongsTo(Career::class);
    }
}
