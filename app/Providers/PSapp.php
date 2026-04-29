<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

use App\Repositories\Informasi\RIapp; 
use App\Repositories\Informasi\RIappInterface;  
class PSapp extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->bind(
            RIappInterface::class,
            RIapp::class
        );
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
