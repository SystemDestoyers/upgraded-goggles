<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Lead extends Model
{
    protected $fillable = ['name', 'email', 'phone', 'type', 'message', 'locale', 'source', 'status', 'ip_address'];
}
