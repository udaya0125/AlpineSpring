<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Career extends Model
{
    //
    protected $fillable = [
        'title',
        'category',
        'location',
        'type',
        'experience',
        'description',
        'salary'
    ];

    public function careerForms()
    {
        return $this->hasMany(CareerForm::class);
    }
}
