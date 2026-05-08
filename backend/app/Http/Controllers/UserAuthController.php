<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UserAuthController extends Controller
{
    public function authenticate(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password'  => 'required|min:5'
        ]);


        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Please fix the validation errors',
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 400);
        }
        if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            $userId = auth('sanctum')->user()->id;
            $user = User::find($userId);

            $token = $user->createToken('token')->plainTextToken;
            return response()->json([
                'status' => true,
                'message' => 'You have logged in successfully',
                'data' => [
                    'name' => $user->name,
                    'token' => $token
                ]
            ], 200);
        } else {
            return response()->json([
                'status' => false,
                'message' => 'Invalid credentials',
                'data' => []
            ], 400);
        }
    }

    // Register User
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|min:3',
            'email' => 'required|email|unique:users',
            'password'  => 'required|min:5'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Please fix the validation errors',
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 400);
        }

        $user = new User();
        $user->name = $request->name;
        $user->email = $request->email;
        $user->password = Hash::make($request->password);
        $user->role = 'user';
        $user->save();

        return response()->json([
            'status' => true,
            'message' => 'You have registered successfully',
            'data' => []
        ], 201);
    }
}
