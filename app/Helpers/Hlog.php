<?php

namespace App\Helpers; 

use App\Models\LogActivity as LogActivityModel;
use App\Models\PathTransaction;
use Illuminate\Support\Carbon;

class Hlog {
    public static function _($v){
        echo "<pre>";
        print_r($v);
    }
    public static function addToLog($subject, $request, $status = true)
    {
        $log = [];
        $log['subject'] = $subject;
        $log['method'] = $status ? $request->method() : "";
        $log['agent'] = $status ? $request->header('user-agent') : "";
        $log['username'] = auth()->check() ? auth()->user()->username : "";
        $log['user_id'] = auth()->check() ? auth()->user()->id : 1;
        LogActivityModel::create($log);
    }

    public static function pathTransaction($subject, $code, $username, $userId)
    {
        PathTransaction::create([
            'subject'   => $subject,
            'transaction_code'   => $code,
            'username'  => $username,
            'user_id'  => $userId,
            'signature' => Carbon::now(),
        ]);
    }

    public static function deleteToLog()
    {
        $thresholdDate = Carbon::now()->subMonths(3);

        // Delete records older than the threshold date
        LogActivityModel::where('created_at', '<', $thresholdDate)->delete();
    }
}
