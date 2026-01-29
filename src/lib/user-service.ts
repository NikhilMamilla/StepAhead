import { db } from './firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

export interface UserStats {
    progress: number;
    tasksCompleted: number;
    projectsUploaded: number;
    dailyStreak: number;
}

export interface UserActivity {
    day: string;
    tasks: number;
}

export interface UserProfile {
    uid: string;
    displayName: string;
    stats: UserStats;
    weeklyActivity: UserActivity[];
    currentChallenge: {
        title: string;
        description: string;
        url: string;
    };
    nextModule: {
        title: string;
        description: string;
    };
}

const DEFAULT_WEEKLY_ACTIVITY: UserActivity[] = [
    { day: 'Mon', tasks: 4 },
    { day: 'Tue', tasks: 3 },
    { day: 'Wed', tasks: 5 },
    { day: 'Thu', tasks: 2 },
    { day: 'Fri', tasks: 6 },
    { day: 'Sat', tasks: 4 },
    { day: 'Sun', tasks: 3 },
];

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
    }
    return null;
};

export const initializeUserProfile = async (uid: string, displayName: string) => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        const initialProfile: UserProfile = {
            uid,
            displayName,
            stats: {
                progress: 10, // Start with some progress
                tasksCompleted: 0,
                projectsUploaded: 0,
                dailyStreak: 1,
            },
            weeklyActivity: DEFAULT_WEEKLY_ACTIVITY,
            currentChallenge: {
                title: "Two Sum",
                description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
                url: "https://leetcode.com/problems/two-sum/",
            },
            nextModule: {
                title: "Data Structures & Algorithms (DSA)",
                description: "Intro to Data Structures",
            },
        };
        await setDoc(docRef, initialProfile);
        return initialProfile;
    }
    return docSnap.data() as UserProfile;
};

export const subscribeToUserProfile = (uid: string, callback: (profile: UserProfile) => void) => {
    const docRef = doc(db, 'users', uid);
    return onSnapshot(docRef, (doc) => {
        if (doc.exists()) {
            callback(doc.data() as UserProfile);
        }
    });
};

export const updateStats = async (uid: string, stats: Partial<UserStats>) => {
    const docRef = doc(db, 'users', uid);
    await setDoc(docRef, { stats }, { merge: true });
};
