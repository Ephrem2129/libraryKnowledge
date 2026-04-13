export interface Notification {
    id: string;
    type: 'article_added' | 'lesson_shared' | 'content_approved' | 'new_message' | 'mention' | 'recommendation' | 'content_rejected';
    category: 'knowledge' | 'collaboration' | 'system';
    priority: 'low' | 'medium' | 'high';
    title: string;
    message: string;
    time: string;
    read: boolean;
    link?: string;
    actor?: string;
}

export const initialNotifications: Notification[] = [
    { id: 'n1', type: 'content_approved', category: 'knowledge', priority: 'high', title: 'Article Approved', message: 'Your article "Standard Procedure for New User Registration" has been approved by admin.', time: '2 min ago', read: false, actor: 'Abebe Kebede' },
    { id: 'n2', type: 'new_message', category: 'collaboration', priority: 'medium', title: 'New Chat Message', message: 'Bereket Tadesse sent you a message in "Overdue Handling Discussion".', time: '15 min ago', read: false, actor: 'Bereket Tadesse' },
    { id: 'n3', type: 'recommendation', category: 'knowledge', priority: 'low', title: 'Knowledge Recommendation', message: 'Based on your recent activity: "Catalog Data Entry Standards" may be useful to you.', time: '1 hr ago', read: false },
    { id: 'n4', type: 'lesson_shared', category: 'knowledge', priority: 'medium', title: 'New Lesson Learned Shared', message: 'Eleni Haile shared a new lesson: "Fragile Manuscript Damaged During Reader Access".', time: '2 hrs ago', read: false, actor: 'Eleni Haile' },
    { id: 'n5', type: 'mention', category: 'collaboration', priority: 'high', title: 'You Were Mentioned', message: 'Hana Bekele mentioned you in the "Digital Services" chat channel.', time: '3 hrs ago', read: true, actor: 'Hana Bekele' },
    { id: 'n6', type: 'article_added', category: 'knowledge', priority: 'medium', title: 'New Knowledge Article', message: 'Solomon Girma added "Emergency Procedures for Library Incidents" to the repository.', time: '5 hrs ago', read: true, actor: 'Solomon Girma' },
    { id: 'n7', type: 'recommendation', category: 'knowledge', priority: 'low', title: 'Weekly Knowledge Digest', message: 'Your personalized weekly knowledge digest is ready. 5 new articles match your expertise.', time: '1 day ago', read: true },
    { id: 'n8', type: 'content_approved', category: 'knowledge', priority: 'high', title: 'Lesson Approved', message: 'Your lesson "Long Queue During Student Registration Peak" was approved.', time: '1 day ago', read: true, actor: 'Firehiwot Girma' },
    { id: 'n9', type: 'new_message', category: 'collaboration', priority: 'medium', title: 'New Chat Message', message: 'Mekdes Alemu replied to your message in "Reference Services Chat".', time: '2 days ago', read: true, actor: 'Mekdes Alemu' },
    { id: 'n10', type: 'article_added', category: 'knowledge', priority: 'medium', title: 'New Knowledge Article', message: 'Hana Bekele added "Digital Resource Access and E-Library Services" to the repository.', time: '2 days ago', read: true, actor: 'Hana Bekele' },
    { id: 'n11', type: 'recommendation', category: 'knowledge', priority: 'low', title: 'AI Knowledge Suggestion', message: 'Based on your role, you may benefit from reading "Staff Onboarding and Training Framework".', time: '3 days ago', read: true },
    { id: 'n12', type: 'content_rejected', category: 'knowledge', priority: 'high', title: 'Content Needs Revision', message: 'Your submitted article "Managing Overdue Items" needs revision. Please review admin feedback.', time: '3 days ago', read: true, actor: 'Abebe Kebede' },
    { id: 'n13', type: 'lesson_shared', category: 'knowledge', priority: 'medium', title: 'New Lesson Learned', message: 'Tigist Hailu shared a new lesson on new staff onboarding productivity challenges.', time: '4 days ago', read: true, actor: 'Tigist Hailu' },
    { id: 'n14', type: 'mention', category: 'collaboration', priority: 'high', title: 'You Were Mentioned', message: 'Dawit Mengistu mentioned you in the "Acquisitions Discussion" thread.', time: '5 days ago', read: true, actor: 'Dawit Mengistu' },
    { id: 'n15', type: 'recommendation', category: 'knowledge', priority: 'low', title: 'New Best Practice Alert', message: 'A new best practice on "Digitization Priority" was added to the Knowledge Repository.', time: '1 week ago', read: true },
];
