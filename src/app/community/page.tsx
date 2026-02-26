'use client';

import React, { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Image as ImageIcon, MessageCircle, Heart, Share2, MoreHorizontal, Bookmark, AlertCircle, EyeOff, UserX, Send } from "lucide-react";
import Image from 'next/image';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { communityPosts as initialCommunityPosts, CommunityPost, Comment } from '@/lib/community-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const CreatePostForm = ({ currentUser, onCreatePost }: { currentUser: { name: string, avatarId: string }, onCreatePost: (content: string, imageId?: string) => void }) => {
    const [content, setContent] = useState('');
    const [includeImage, setIncludeImage] = useState(false);
    const { toast } = useToast();
    const currentUserAvatar = PlaceHolderImages.find(img => img.id === currentUser.avatarId);

    const handleSubmit = () => {
        if (!content.trim() && !includeImage) {
            toast({
                variant: 'destructive',
                title: 'Cannot create empty post',
                description: 'Please write something or add an image before posting.',
            });
            return;
        }

        let imageId: string | undefined;
        if (includeImage) {
            const availableImages = PlaceHolderImages.filter(img => img.id.includes('community-post-image') || img.id.includes('shop-'));
            if (availableImages.length > 0) {
                 imageId = availableImages[Math.floor(Math.random() * availableImages.length)].id;
            }
            toast({
                title: "Image Added",
                description: "A placeholder image has been attached to your post.",
            });
        }
        
        onCreatePost(content, imageId);
        setContent('');
        setIncludeImage(false);
    };

    return (
        <Card className="rounded-3xl shadow-sm">
            <CardContent className="p-4">
                <div className="flex items-start gap-4">
                    <Avatar>
                        {currentUserAvatar && <AvatarImage src={currentUserAvatar.imageUrl} alt={currentUser.name} />}
                        <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="w-full">
                        <Textarea 
                            placeholder={`What's on your mind, ${currentUser.name}?`} 
                            className="bg-secondary border-none text-base h-24"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        <div className="flex justify-between items-center mt-2">
                             <div className="flex gap-2">
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className={cn("text-muted-foreground", includeImage && "text-primary bg-accent")}
                                    onClick={() => setIncludeImage(!includeImage)}
                                    aria-label="Add image"
                                >
                                    <ImageIcon className="w-5 h-5"/>
                                </Button>
                             </div>
                             <Button className="rounded-full font-bold" onClick={handleSubmit}>Post</Button>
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


const PostCard = ({ 
    post,
    currentUser,
    onLike,
    onAddComment,
    onShare,
    onMenuAction,
    onDeletePost
}: { 
    post: CommunityPost;
    currentUser: { name: string, avatarId: string };
    onLike: (postId: string, liked: boolean) => void;
    onAddComment: (postId: string, commentText: string) => void;
    onShare: () => void;
    onMenuAction: (action: string) => void;
    onDeletePost: (postId: string) => void;
}) => {
    const [isLiked, setIsLiked] = useState(false);
    const [newComment, setNewComment] = useState('');
    const authorAvatar = PlaceHolderImages.find(img => img.id === post.authorAvatarId);
    const postImage = post.imageId ? PlaceHolderImages.find(img => img.id === post.imageId) : null;
    const isOwnPost = post.author === currentUser.name;
    const currentUserAvatar = PlaceHolderImages.find(img => img.id === currentUser.avatarId);

    const handleLikeClick = () => {
        onLike(post.id, !isLiked);
        setIsLiked(!isLiked);
    };
    
    const handleCommentSubmit = () => {
        if (!newComment.trim()) return;
        onAddComment(post.id, newComment);
        setNewComment('');
    };

    return (
        <Card className="rounded-3xl shadow-sm overflow-hidden animate-in fade-in-50">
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
                        <DropdownMenuItem onClick={() => onMenuAction('Save post to Library')}>
                            <Bookmark className="mr-2 h-4 w-4" />
                            <span>Save post to Library</span>
                        </DropdownMenuItem>
                        {isOwnPost ? (
                            <>
                                <DropdownMenuItem disabled onClick={() => onMenuAction('Edit post')}><span>Edit Post</span></DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onDeletePost(post.id)} className="text-destructive focus:bg-destructive/10 focus:text-destructive"><span>Delete Post</span></DropdownMenuItem>
                            </>
                        ) : (
                            <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => onMenuAction('Not interested')}>
                                    <EyeOff className="mr-2 h-4 w-4" />
                                    <span>Not interested</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onMenuAction(`Don't recommend ${post.author}`)}>
                                    <UserX className="mr-2 h-4 w-4" />
                                    <span>Don't recommend {post.author}</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onMenuAction('Report post')} className="text-destructive focus:text-destructive">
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
                       <Heart className={cn("w-4 h-4 transition-colors", isLiked ? "text-red-500 fill-current" : "")}/>
                       <span>{post.likes}</span>
                    </div>
                    <span className="text-sm">{post.comments.length} comments</span>
                 </div>
                 <Separator />
                 <div className="grid grid-cols-3 w-full gap-2">
                    <Button variant="ghost" className="font-bold text-muted-foreground" onClick={handleLikeClick}>
                        <Heart className={cn("mr-2 w-5 h-5 transition-colors", isLiked && "text-red-500 fill-current")} /> Like
                    </Button>
                    <Button variant="ghost" className="font-bold text-muted-foreground"><MessageCircle className="mr-2 w-5 h-5"/> Comment</Button>
                    <Button variant="ghost" className="font-bold text-muted-foreground" onClick={onShare}><Share2 className="mr-2 w-5 h-5"/> Share</Button>
                 </div>
                 <Separator />
                 <div className="w-full space-y-4">
                     {post.comments.map(comment => <PostComment key={comment.id} comment={comment}/>)}
                     <div className="flex items-center gap-3 w-full">
                        <Avatar className="w-8 h-8">
                             {currentUserAvatar && <AvatarImage src={currentUserAvatar.imageUrl} alt={currentUser.name} />}
                             <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <form onSubmit={(e) => { e.preventDefault(); handleCommentSubmit(); }} className="relative flex-1">
                             <Input 
                                placeholder="Write a comment..." 
                                className="rounded-full bg-secondary pr-12"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                             />
                             <Button type="submit" size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full text-muted-foreground">
                                <Send className="w-5 h-5"/>
                             </Button>
                        </form>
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
  const [posts, setPosts] = useState<CommunityPost[]>(initialCommunityPosts);
  const [currentUser, setCurrentUser] = useState({ name: 'Jacob', avatarId: 'user-avatar' });
  const { toast } = useToast();

  useEffect(() => {
    const storedProfile = localStorage.getItem('lingolink-profile');
    if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile);
        setCurrentUser({ name: parsedProfile.name, avatarId: parsedProfile.avatarId });
    }
  }, []);

  const handleCreatePost = (content: string, imageId?: string) => {
    const newPost: CommunityPost = {
      id: `post${Date.now()}`,
      author: currentUser.name,
      authorAvatarId: currentUser.avatarId,
      timestamp: 'Just now',
      content: content,
      imageId: imageId,
      likes: 0,
      comments: [],
    };
    setPosts([newPost, ...posts]);
    toast({ title: "Post created!", description: "Your post is now live." });
  };

  const handleLike = (postId: string, liked: boolean) => {
    setPosts(currentPosts => currentPosts.map(p => 
      p.id === postId 
        ? { ...p, likes: liked ? p.likes + 1 : Math.max(0, p.likes - 1) }
        : p
    ));
    if (liked) {
      toast({ title: "Liked post!" });
    }
  };

  const handleAddComment = (postId: string, commentText: string) => {
    const newComment: Comment = {
      id: `c${Date.now()}`,
      author: currentUser.name,
      authorAvatarId: currentUser.avatarId,
      content: commentText,
      timestamp: 'Just now',
      replies: [],
    };
    setPosts(currentPosts => currentPosts.map(p => 
      p.id === postId 
        ? { ...p, comments: [...p.comments, newComment] } 
        : p
    ));
    toast({ title: "Comment posted!" });
  };
  
  const handleShare = () => {
    toast({ title: "Shared!", description: "A link to the post has been copied to your clipboard." });
    navigator.clipboard.writeText(window.location.href);
  };
  
  const handleMenuAction = (action: string) => {
    toast({ title: "Action", description: `${action} clicked!` });
  };
    
  const handleDeletePost = (postId: string) => {
    setPosts(currentPosts => currentPosts.filter(p => p.id !== postId));
    toast({
        variant: "destructive",
        title: "Post Deleted",
        description: "Your post has been permanently removed.",
    });
  };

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
                     <CreatePostForm currentUser={currentUser} onCreatePost={handleCreatePost} />
                     {posts.map(post => 
                        <PostCard 
                            key={post.id} 
                            post={post}
                            currentUser={currentUser}
                            onLike={handleLike}
                            onAddComment={handleAddComment}
                            onShare={handleShare}
                            onMenuAction={handleMenuAction}
                            onDeletePost={handleDeletePost}
                        />
                    )}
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
