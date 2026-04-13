export interface ChatMessage {
    id: string;
    senderId: string;
    senderName: string;
    senderInitials: string;
    senderColor: string;
    content: string;
    time: string;
    timestamp: number;
}

export interface ChatConversation {
    id: string;
    title: string;
    type: 'inter' | 'cross';
    participants: string[];
    lastMessage: string;
    lastTime: string;
    unread: number;
    messages: ChatMessage[];
}

export const initialChats: ChatConversation[] = [
    {
        id: 'c1',
        title: 'Overdue Book Handling – Best Practice',
        type: 'cross',
        participants: ['s1', 's3', 's9'],
        lastMessage: 'I think we should escalate after 7 days, not 14.',
        lastTime: '10 min ago',
        unread: 2,
        messages: [
            { id: 'm1', senderId: 's3', senderName: 'Bereket Tadesse', senderInitials: 'BT', senderColor: '#2D6A4F', content: 'Hi team! I wanted to discuss our overdue escalation timeline. Currently we wait 14 days before sending a formal notice. I think this is too long.', time: '09:15 AM', timestamp: 1744531800000 },
            { id: 'm2', senderId: 's1', senderName: 'Tigist Hailu', senderInitials: 'TH', senderColor: '#8B6914', content: 'I agree, Bereket. In my experience, 7 days is a more effective trigger. The patron hasn\'t forgotten yet, and the reminder feels timely rather than accusatory.', time: '09:22 AM', timestamp: 1744532200000 },
            { id: 'm3', senderId: 's9', senderName: 'Mekdes Alemu', senderInitials: 'MA', senderColor: '#2A9D8F', content: 'What about SMS reminders? Are we sending those before the formal notice?', time: '09:28 AM', timestamp: 1744532500000 },
            { id: 'm4', senderId: 's3', senderName: 'Bereket Tadesse', senderInitials: 'BT', senderColor: '#2D6A4F', content: 'Yes! SMS at 3 days overdue, then phone call at 7 days, formal letter at 14. I think we should escalate after 7 days, not 14.', time: '09:35 AM', timestamp: 1744532900000 },
            { id: 'm5', senderId: 's1', senderName: 'Tigist Hailu', senderInitials: 'TH', senderColor: '#8B6914', content: 'This sounds like a great improvement. Should we document this as a lesson learned and update the policy article?', time: '09:40 AM', timestamp: 1744533100000 },
        ],
    },
    {
        id: 'c2',
        title: 'Digital Services Team – Weekly Sync',
        type: 'inter',
        participants: ['s5', 's6', 's15', 's17'],
        lastMessage: 'The JSTOR subscription renews next month.',
        lastTime: '1 hr ago',
        unread: 0,
        messages: [
            { id: 'm6', senderId: 's5', senderName: 'Hana Bekele', senderInitials: 'HB', senderColor: '#6A0572', content: 'Good morning team! Quick sync — the JSTOR subscription renews next month. @Kirubel can you check if our IP ranges are up to date in their system?', time: '08:00 AM', timestamp: 1744530100000 },
            { id: 'm7', senderId: 's6', senderName: 'Kirubel Tesfaye', senderInitials: 'KT', senderColor: '#023E8A', content: 'Yes, I\'ll check this morning. Also reminder that the server maintenance window is this Saturday 2–4 AM. I\'ll send proper notice to all departments.', time: '08:07 AM', timestamp: 1744530400000 },
            { id: 'm8', senderId: 's17', senderName: 'Eleni Haile', senderInitials: 'EH', senderColor: '#9B2226', content: 'Thanks for the heads up. I\'m also pushing the manuscript digitization batch job Saturday morning — will coordinate with you Kirubel.', time: '08:15 AM', timestamp: 1744530800000 },
            { id: 'm9', senderId: 's15', senderName: 'Selamawit Bekele', senderInitials: 'SB', senderColor: '#F4A261', content: 'The cataloging backlog for new Amharic acquisitions is now down to 23 items. Should be cleared by end of week.', time: '08:22 AM', timestamp: 1744531100000 },
            { id: 'm10', senderId: 's5', senderName: 'Hana Bekele', senderInitials: 'HB', senderColor: '#6A0572', content: 'Great progress, Selamawit! The JSTOR subscription renews next month.', time: '08:30 AM', timestamp: 1744531500000 },
        ],
    },
    {
        id: 'c3',
        title: 'Community Reading Program – Planning',
        type: 'inter',
        participants: ['s11', 's12', 's25'],
        lastMessage: 'Let\'s partner with Lideta Primary School for April.',
        lastTime: '3 hrs ago',
        unread: 1,
        messages: [
            { id: 'm11', senderId: 's11', senderName: 'Yohannes Tesfaye', senderInitials: 'YT', senderColor: '#E76F51', content: 'Team — April\'s children\'s story hour needs fresh planning. Attendance was low in March. Ideas?', time: '07:00 AM', timestamp: 1744526800000 },
            { id: 'm12', senderId: 's25', senderName: 'Lidya Kebede', senderInitials: 'LK', senderColor: '#F4D03F', content: 'I think we need better outreach. The flyers we post inside the library only reach people already here. We need to go to the schools!', time: '07:08 AM', timestamp: 1744527100000 },
            { id: 'm13', senderId: 's12', senderName: 'Zinash Mulatu', senderInitials: 'ZM', senderColor: '#48CAE4', content: 'Agreed! I have a contact at Lideta Primary School. They loved our last event. Let\'s partner with them for April.', time: '07:20 AM', timestamp: 1744527600000 },
            { id: 'm14', senderId: 's11', senderName: 'Yohannes Tesfaye', senderInitials: 'YT', senderColor: '#E76F51', content: 'Perfect. Let\'s partner with Lideta Primary School for April. Zinash, please coordinate the visit to arrange promotion through their classrooms.', time: '07:35 AM', timestamp: 1744528200000 },
        ],
    },
    {
        id: 'c4',
        title: 'General Staff Channel',
        type: 'cross',
        participants: ['s1', 's2', 's3', 's5', 's7', 's9'],
        lastMessage: 'Happy Ethiopian New Year! 🎉',
        lastTime: '2 days ago',
        unread: 0,
        messages: [
            { id: 'm15', senderId: 's2', senderName: 'Abebe Kebede', senderInitials: 'AK', senderColor: '#5C3A1E', content: 'Dear all, great work this quarter! The library served over 12,000 patrons in Q1. Congratulations to everyone. 🌟', time: 'Apr 10', timestamp: 1744358400000 },
            { id: 'm16', senderId: 's7', senderName: 'Solomon Girma', senderInitials: 'SG', senderColor: '#D62828', content: 'Thank you Director Abebe! The reading hall team worked very hard during exam season. Happy Ethiopian New Year! 🎉', time: 'Apr 10', timestamp: 1744358800000 },
            { id: 'm17', senderId: 's5', senderName: 'Hana Bekele', senderInitials: 'HB', senderColor: '#6A0572', content: 'Happy Ethiopian New Year! 🎉 Looking forward to another great year of serving our community!', time: 'Apr 10', timestamp: 1744359100000 },
        ],
    },
];
