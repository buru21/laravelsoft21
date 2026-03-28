<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\PostController;
use Inertia\Inertia;

Route::get('/posts', [PostController::class, 'index'])->name('posts.index');

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});
Route::get('/hello', function () {
    return Inertia::render('hello', [
        'message' => '안녕하세요',
    ]);
});

require __DIR__.'/settings.php';
