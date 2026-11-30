<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Datos del día de un usuario (uno por fecha).
        Schema::create('food_days', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->date('date');
            $table->unsignedTinyInteger('water_glasses')->default(0);
            $table->timestamps();

            $table->unique(['user_id', 'date']);
        });

        // Cada registro de comida del día, en la sección (meal) que corresponda.
        Schema::create('food_entries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('food_day_id')->constrained()->onDelete('cascade');
            $table->string('meal', 20);
            $table->time('eaten_time')->nullable();
            $table->string('description', 500);
            $table->string('quantity', 50)->nullable();
            $table->unsignedSmallInteger('kcal')->nullable();
            $table->string('hunger', 20)->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('food_entries');
        Schema::dropIfExists('food_days');
    }
};
