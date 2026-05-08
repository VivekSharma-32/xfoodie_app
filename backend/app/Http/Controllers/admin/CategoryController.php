<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;

class CategoryController extends Controller
{
    // this method will fetch all catgories
    public function index()
    {
        $category = Category::orderBy('created_at', 'desc')->get();

        return response()->json([
            'status' => true,
            'message' => 'Categories fetched successfully',
            'data' => [
                'categories' => $category
            ]
        ], 200);
    }

    // this method will save a category in DB
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|min:3'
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

        $category = new Category();
        $category->name = $request->name;
        $category->status = 'active';
        $category->save();

        return response()->json([
            'status' => true,
            'message' => 'Category added successfully',
            'data' => [
                'category' => $category
            ]
        ], 200);
    }

    // this method will fetch a single catgory
    public function show($id)
    {
        $category = Category::find($id);

        if ($category == null) {
            return response()->json([
                'status' => false,
                'message' => 'Category not found',
                'data' => []
            ], 404);
        }

        return response()->json([
            'status' => true,
            'message' => 'Category fetched successfully',
            'data' => [
                'category' => $category
            ]
        ], 200);
    }

    // this method will update a category
    public function update(Request $request, $id)
    {
        $category = Category::find($id);

        if ($category == null) {
            return response()->json([
                'status' => false,
                'message' => 'Category not found',
                'data' => []
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|min:3'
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

        $category->name = $request->name;
        $category->status = 'active';
        $category->save();

        return response()->json([
            'status' => true,
            'message' => 'Category updated successfully',
            'data' => [
                'category' => $category
            ]
        ], 200);
    }

    // this method will delete a category
    public function destroy($id)
    {
        $category = Category::find($id);

        if ($category == null) {
            return response()->json([
                'status' => false,
                'message' => 'Category not found',
                'data' => []
            ], 404);
        }

        $category->delete();

        return response()->json([
            'status' => true,
            'message' => 'Category deleted successfully',
            'data' => [
                'category' => $category
            ]
        ], 200);
    }
}
