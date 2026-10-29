'use client';


import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label';
import { useState, useEffect } from 'react';
import TeamSection from '@/components/dashboard/settings/teamSection';
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AlertDialog, AlertDialogHeader, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog'
import React from 'react'

interface OrganizationData {
    id: string;
    business_name: string;
    website_url: string;
    created_at: string;
}


const SettingsPage = () => {

const [organizationData, setOrganizationData] = useState<OrganizationData>();
const [timezone, setTimezone] = useState("UTC");

    useEffect(() => {
        const fetchOrganizationData = async () => {
        const response = await fetch("/api/organization/fetch");
        const data = await response.json();
        setOrganizationData(data.organization);
    };
    fetchOrganizationData();
    }, []);

    useEffect(() => {
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setTimezone(userTimezone);
    }, []);

    return (
        <div className="p-6 md:p-8 space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-semibold text--white tracking-tight">
                    Settings
                </h1>
                <p className="text-sm text-zinc-400 mt-1">
                    Manage your preferences, security, and account settings.
                </p>
            </div>
            <Card className="border-white/5 bg-[#0A0A0E]">
                <CardHeader>
                    <CardTitle className='text-base font-medium text-white'>
                        Workspace Settings
                    </CardTitle>
                    <CardDescription>
                        General settings for your Organization. (Read-only)
                    </CardDescription>
                </CardHeader>
                <CardContent className='space-y-6'>
                    <div className='grid gap-4 md:grid-cols-2'>
                    <div className="space-y-2">
                    <Label className='text-sm text-zinc-500'>
                            Organization Name
                    </Label>
                    <div className="p-3 rounded-md bg-white/5 border border-white/5 text-sm text-zinc-300">
                        {organizationData?.business_name}
                    </div>
                    </div>
                    <div className="space-y-2">
                    <Label className='text-sm text-zinc-500'>
                            Primary Website
                    </Label>
                    <div className="p-3 rounded-md bg-white/5 border border-white/5 text-sm text-zinc-300">
                        {organizationData?.website_url}
                    </div>
                    </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2 text-white">
                    <Label className="text-zinc-500">Default Language</Label>
                    <div className="p-3 rounded-md bg-white/5 border border-white/5
                    text-sm text-zinc-300">
                    English
                </div>
                </div>
                <div className="space-y-2 text-white">
                <Label className="text-zinc-500">Timezone</Label>
                <div className="p-3 rounded-md bg-white/5 border border-white/5
                text-sm text-zinc-300">
                {timezone}
                </div>
                </div>
                </div>
                </CardContent>
            </Card>

            <TeamSection />
            <Card className="border-red-500/10 bg-red-500/2">
            <CardHeader>
                <CardTitle className="text-base font-medium text-red-500">
                Danger Zone
            </CardTitle>
            <CardDescription className="text-red-500/60">
                Irreversible actions for this workspace.
            </CardDescription>
            </CardHeader>
            <CardContent>
            <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                <p className="text-sm font-medium text-zinc-300">
                Delete Workspace
                </p>
                <p className="text-xs text-zinc-500">
                Permanently delete all knowledge, conversations, and settings.
                </p>
                </div>
                <AlertDialog>
                <AlertDialogTrigger
  render={
    <Button
      variant="destructive"
      className="bg-red-500/10 text-red-500 hover:bg-red-500/20"
    />
  }
>
  <Trash2 className="w-4 h-4 mr-2" />
  Delete
</AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Workspace</AlertDialogTitle>
                        <AlertDialogDescription>
                        This action cannot be undone. this will Permanently delete all knowledge, conversations, and settings.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-transparent text-zinc-300 hover:bg-white/5 hover:text-white">
                        Cancel</AlertDialogCancel>
                        <AlertDialogAction className="bg-red-500/10 text-red-500 hover:bg-red-500/20">
                        Delete Workspace
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
                </AlertDialog>
                </div>
                </CardContent>
        </Card>
        </div>
        );
};

export default SettingsPage