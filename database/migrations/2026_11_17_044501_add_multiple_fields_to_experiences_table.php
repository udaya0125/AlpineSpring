<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('experiences', function (Blueprint $table) {
            //
            $table->string('is_bar')->default('no')->after('capacity');
            $table->string('is_roof_top')->default('no')->after('is_bar');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('experiences', function (Blueprint $table) {
            //
            $table->dropColumn('is_bar');
            $table->dropColumn('is_roof_top');
        });
    }
};
