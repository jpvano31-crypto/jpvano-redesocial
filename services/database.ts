
import { User, Post, Story, Message } from '../types';
import { MOCK_USERS, MOCK_POSTS } from '../constants';

const DB_KEYS = {
  USERS: 'jp_db_users',
  POSTS: 'jp_db_posts',
  STORIES: 'jp_db_stories',
  MESSAGES: 'jp_db_messages',
  SAVED: 'jp_db_saved_ids'
};

class JPDatabase {
  private static instance: JPDatabase;

  private constructor() {
    this.init();
  }

  public static getInstance(): JPDatabase {
    if (!JPDatabase.instance) {
      JPDatabase.instance = new JPDatabase();
    }
    return JPDatabase.instance;
  }

  private init() {
    if (!localStorage.getItem(DB_KEYS.USERS)) {
      this.save(DB_KEYS.USERS, MOCK_USERS);
    }
    if (!localStorage.getItem(DB_KEYS.POSTS)) {
      this.save(DB_KEYS.POSTS, MOCK_POSTS);
    }
    if (!localStorage.getItem(DB_KEYS.STORIES)) {
      this.save(DB_KEYS.STORIES, []);
    }
    if (!localStorage.getItem(DB_KEYS.MESSAGES)) {
      this.save(DB_KEYS.MESSAGES, {});
    }
    if (!localStorage.getItem(DB_KEYS.SAVED)) {
      this.save(DB_KEYS.SAVED, []);
    }
  }

  private save(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  private get(key: string): any {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  // API Pública do Banco
  public getUsers(): User[] { return this.get(DB_KEYS.USERS); }
  public saveUsers(users: User[]) { this.save(DB_KEYS.USERS, users); }

  public getPosts(): Post[] { return this.get(DB_KEYS.POSTS); }
  public savePosts(posts: Post[]) { this.save(DB_KEYS.POSTS, posts); }

  public getStories(): Story[] { return this.get(DB_KEYS.STORIES); }
  public saveStories(stories: Story[]) { this.save(DB_KEYS.STORIES, stories); }

  public getMessages(): Record<string, Message[]> { return this.get(DB_KEYS.MESSAGES); }
  public saveMessages(messages: Record<string, Message[]>) { this.save(DB_KEYS.MESSAGES, messages); }

  public getSavedIds(): string[] { return this.get(DB_KEYS.SAVED); }
  public saveSavedIds(ids: string[]) { this.save(DB_KEYS.SAVED, ids); }

  public resetDatabase() {
    localStorage.removeItem(DB_KEYS.USERS);
    localStorage.removeItem(DB_KEYS.POSTS);
    localStorage.removeItem(DB_KEYS.STORIES);
    localStorage.removeItem(DB_KEYS.MESSAGES);
    localStorage.removeItem(DB_KEYS.SAVED);
    this.init();
    window.location.reload();
  }

  public getFullDump() {
    return {
      users: this.getUsers(),
      posts: this.getPosts(),
      stories: this.getStories(),
      messages: this.getMessages(),
      savedIds: this.getSavedIds()
    };
  }
}

export const db = JPDatabase.getInstance();
