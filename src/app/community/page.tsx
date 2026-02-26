'use client';

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Image as ImageIcon, MessageCircle, Heart, Share2, MoreHorizontal, Bookmark, AlertCircle, EyeOff, UserX, Send } from "lucide-react";
import Image from 'next/image';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { communityPosts, CommunityPost, Comment } from '@/lib/community-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const currentUserAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

const CreatePostForm = () => {
    return (
        <Card className="rounded-3xl shadow-sm">
            <CardContent className="p-4">
                <div className="flex items-start gap-4">
                    <Avatar>
                        {currentUserAvatar && <AvatarImage src={currentUserAvatar.imageUrl} alt="Jacob" />}
                        <AvatarFallback>J</AvatarFallback>
                    </Avatar>
                    <div className="w-full">
                        <Textarea placeholder="What's on your mind, Jacob?" className="bg-secondary border-none text-base h-24"/>
                        <div className="flex justify-between items-center mt-2">
                             <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="text-muted-foreground"><ImageIcon className="w-5 h-5"/></Button>
                             </div>
                             <Button className="rounded-full font-bold">Post</Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

const PostComment = ({ comment }: { comment: Comment }) => {
    const authorAvatar = PlaceHolderImages.find(img => img.id === comment.authorAvatarId);
    return (
        <div className="flex items-start gap-3">
             <Avatar className="w-8 h-8">
                {authorAvatar && <AvatarImage src={authorAvatar.imageUrl} alt={comment.author} />}
                <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="bg-secondary rounded-2xl px-3 py-2">
                    <div className="flex justify-between items-center">
                        <p className="font-bold text-sm">{comment.author}</p>
                        <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
                    </div>
                    <p className="text-sm">{comment.content}</p>
                </div>
                {comment.replies.map(reply => (
                     <div key={reply.id} className="mt-2 flex items-start gap-3">
                        <Avatar className="w-6 h-6">
                            {(() => {
                                const replyAuthorAvatar = PlaceHolderImages.find(img => img.id === reply.authorAvatarId);
                                return replyAuthorAvatar ? <AvatarImage src={replyAuthorAvatar.imageUrl} alt={reply.author} /> : null;
                            })()}
                            <AvatarFallback>{reply.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="bg-muted/50 rounded-2xl px-3 py-2">
                                <p className="font-bold text-sm">{reply.author}</p>
                                <p className="text-sm">{reply.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const PostCard = ({ post }: { post: CommunityPost }) => {
    const { toast } = useToast();
    const authorAvatar = PlaceHolderImages.find(img => img.id === post.authorAvatarId);
    const postImage = post.imageId ? PlaceHolderImages.find(img => img.id === post.imageId) : null;
    const isOwnPost = post.author === 'Jacob';

    const handleMenuClick = (action: string) => {
        toast({ title: "Action", description: `${action} clicked!` });
    };

    return (
        <Card className="rounded-3xl shadow-sm overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-3 p-4">
                <Avatar>
                    {authorAvatar && <AvatarImage src={authorAvatar.imageUrl} alt={post.author} />}
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <p className="font-bold">{post.author}</p>
                    <p className="text-sm text-muted-foreground">{post.timestamp}</p>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <MoreHorizontal className="w-5 h-5"/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleMenuClick('Save to Library')}>
                            <Bookmark className="mr-2 h-4 w-4" />
                            <span>Save post to Library</span>
                        </DropdownMenuItem>
                        {isOwnPost ? (
                            <>
                                <DropdownMenuItem onClick={() => handleMenuClick('Edit post')}><span>Edit Post</span></DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleMenuClick('Delete post')} className="text-destructive"><span>Delete Post</span></DropdownMenuItem>
                            </>
                        ) : (
                            <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => handleMenuClick('Not interested')}>
                                    <EyeOff className="mr-2 h-4 w-4" />
                                    <span>Not interested</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleMenuClick(`Don't recommend ${post.author}`)}>
                                    <UserX className="mr-2 h-4 w-4" />
                                    <span>Don't recommend {post.author}</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleMenuClick('Report post')} className="text-destructive">
                                    <AlertCircle className="mr-2 h-4 w-4" />
                                    <span>Report post</span>
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
            <CardContent className="px-4 pb-2">
                <p className="whitespace-pre-wrap">{post.content}</p>
            </CardContent>
            {postImage && (
                 <CardContent className="p-0">
                    <div className="aspect-video relative">
                        <Image src={postImage.imageUrl} alt="Post image" fill objectFit="cover" data-ai-hint={postImage.imageHint}/>
                    </div>
                </CardContent>
            )}
            <CardFooter className="p-4 flex flex-col items-start gap-4">
                 <div className="flex justify-between w-full text-muted-foreground">
                    <div className="flex items-center gap-1 text-sm">
                       <Heart className="w-4 h-4 text-red-500 fill-current"/>
                       <span>{post.likes}</span>
                    </div>
                    <span className="text-sm">{post.comments.length} comments</span>
                 </div>
                 <Separator />
                 <div className="grid grid-cols-3 w-full gap-2">
                    <Button variant="ghost" className="font-bold text-muted-foreground"><Heart className="mr-2 w-5 h-5"/> Like</Button>
                    <Button variant="ghost" className="font-bold text-muted-foreground"><MessageCircle className="mr-2 w-5 h-5"/> Comment</Button>
                    <Button variant="ghost" className="font-bold text-muted-foreground"><Share2 className="mr-2 w-5 h-5"/> Share</Button>
                 </div>
                 <Separator />
                 <div className="w-full space-y-4">
                     {post.comments.map(comment => <PostComment key={comment.id} comment={comment}/>)}
                     <div className="flex items-center gap-3 w-full">
                        <Avatar className="w-8 h-8">
                             {currentUserAvatar && <AvatarImage src={currentUserAvatar.imageUrl} alt="Jacob" />}
                             <AvatarFallback>J</AvatarFallback>
                        </Avatar>
                        <div className="relative flex-1">
                             <Input placeholder="Write a comment..." className="rounded-full bg-secondary pr-12"/>
                             <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full text-muted-foreground">
                                <Send className="w-5 h-5"/>
                             </Button>
                        </div>
                     </div>
                 </div>
            </CardFooter>
        </Card>
    );
};

const CommunityRules = () => (
    <Card className="rounded-3xl shadow-sm">
        <CardHeader>
            <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2">Community Rules</h3>
                <ul className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Be respectful and supportive.</li>
                    <li>Keep conversations relevant to language learning.</li>
                    <li>No spam or self-promotion.</li>
                    <li>Do not share personal information.</li>
                    <li>Report any inappropriate behavior.</li>
                </ul>
            </CardContent>
        </CardHeader>
    </Card>
);

export default function CommunityPage() {
  return (
    <div className="flex flex-col h-full bg-secondary text-foreground">
       <header className="flex items-center justify-between p-4 sm:p-6 border-b bg-background sticky top-0 z-10">
         <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Community</h1>
        </div>
        <p className="text-sm text-muted-foreground font-medium">Share your progress & connect</p>
      </header>

      <main className="flex-1 overflow-y-auto">
         <div className="max-w-4xl mx-auto p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                     <CreatePostForm />
                     {communityPosts.map(post => <PostCard key={post.id} post={post} />)}
                </div>
                <div className="hidden lg:block space-y-6">
                    <CommunityRules />
                </div>
            </div>
         </div>
      </main>
    </div>
  );
}
