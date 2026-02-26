export type Comment = {
    id: string;
    author: string;
    authorAvatarId: string;
    content: string;
    timestamp: string;
    replies: Comment[];
};

export type CommunityPost = {
    id: string;
    author: string;
    authorAvatarId: string;
    timestamp: string;
    content: string;
    imageId?: string;
    likes: number;
    comments: Comment[];
};

export const communityPosts: CommunityPost[] = [
    {
        id: 'post1',
        author: 'Elena',
        authorAvatarId: 'community-avatar-1',
        timestamp: '2h ago',
        content: "Just finished the 'Past Tense' unit! It was tough but I finally get the difference between preterite and imperfect. ¡Por fin! 😄 Anyone have tips for remembering the irregular verbs?",
        imageId: 'community-post-image-1',
        likes: 42,
        comments: [
            {
                id: 'c1',
                author: 'Jacob',
                authorAvatarId: 'user-avatar',
                content: 'Nice one, Elena! For irregulars, I use flashcards and try to write a new sentence with one every day. It really helps!',
                timestamp: '1h ago',
                replies: [
                     {
                        id: 'r1',
                        author: 'Elena',
                        authorAvatarId: 'community-avatar-1',
                        content: 'Great idea, Jacob! I\'ll try that. Thanks!',
                        timestamp: '30m ago',
                        replies: []
                    }
                ]
            }
        ]
    },
    {
        id: 'post2',
        author: 'Carlos',
        authorAvatarId: 'community-avatar-2',
        timestamp: '8h ago',
        content: "My trip to Seville was amazing! Putting my Spanish skills to the test and ordering tapas was a highlight. The people are so friendly. If you get a chance to go, do it!",
        imageId: 'community-post-image-2',
        likes: 128,
        comments: []
    },
    {
        id: 'post3',
        author: 'Jacob',
        authorAvatarId: 'user-avatar',
        timestamp: '1d ago',
        content: "What's the most beautiful word you've learned in Spanish so far? For me, it's 'ojalá', which means 'hopefully' or 'I wish'. It has such a poetic sound.",
        likes: 76,
        comments: [
            {
                id: 'c2',
                author: 'Carlos',
                authorAvatarId: 'community-avatar-2',
                content: "Good one! I like 'amanecer' - 'dawn'.",
                timestamp: '22h ago',
                replies: []
            }
        ]
    }
];
