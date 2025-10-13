<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ActivityLogs; // Add this import

class ActivityLogsController extends Controller
{
    public function index()
    {
        // Fetch all logs, latest first
        $logs = ActivityLogs::latest()->get();

        return response()->json([
            'success' => true,
            'data' => $logs
        ]);
    }
}