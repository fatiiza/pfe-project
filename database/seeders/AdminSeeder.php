<?php

namespace Database\Seeders;

use App\Models\Admin;
use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $superAdminRole = Role::query()->firstOrCreate(
            ['slug' => 'super-admin'],
            ['name' => 'Super Admin', 'description' => 'Full system access']
        );

        $permissions = [
            ['name' => 'Manage Clients', 'slug' => 'manage-clients', 'group' => 'clients'],
            ['name' => 'Manage Requests', 'slug' => 'manage-requests', 'group' => 'requests'],
            ['name' => 'Manage Payments', 'slug' => 'manage-payments', 'group' => 'payments'],
            ['name' => 'Manage Blog', 'slug' => 'manage-blog', 'group' => 'content'],
            ['name' => 'Manage Portfolio', 'slug' => 'manage-portfolio', 'group' => 'content'],
            ['name' => 'Manage Settings', 'slug' => 'manage-settings', 'group' => 'system'],
        ];

        $permissionIds = [];
        foreach ($permissions as $perm) {
            $permission = Permission::query()->firstOrCreate(['slug' => $perm['slug']], $perm);
            $permissionIds[] = $permission->id;
        }

        $superAdminRole->permissions()->sync($permissionIds);

        $admin = Admin::query()->firstOrCreate(
            ['email' => 'admin@infinitybs.com'],
            [
                'name' => 'System Administrator',
                'password' => Hash::make('Admin@123456'),
                'phone' => '+1-555-0100',
                'is_active' => true,
            ]
        );

        $admin->roles()->sync([$superAdminRole->id]);
    }
}
