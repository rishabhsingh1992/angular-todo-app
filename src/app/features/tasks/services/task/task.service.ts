import { inject, Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import {
  addDoc,
  collection,
  collectionData,
  deleteDoc,
  doc,
  Firestore,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from '@angular/fire/firestore';
import { Task, TaskList } from '@models/task.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);

  private listsSubject = new BehaviorSubject<TaskList[]>([]);
  lists$ = this.listsSubject.asObservable();

  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  private selectedListSubject = new BehaviorSubject<TaskList | null>(null);
  selectedList$ = this.selectedListSubject.asObservable();

  private get uid(): string {
    const uid = this.auth.currentUser?.uid;

    if (!uid) {
      throw new Error('User not authenticated');
    }

    return uid;
  }

  private get selectedListId(): string {
    const id = this.selectedListSubject.value?.id;

    if (!id) {
      throw new Error('No list selected');
    }

    return id;
  }

  private listsCollection() {
    return collection(this.firestore, 'users', this.uid, 'todos');
  }

  private listDoc(listId = this.selectedListId) {
    return doc(this.firestore, 'users', this.uid, 'todos', listId);
  }

  private tasksCollection(listId = this.selectedListId) {
    return collection(
      this.firestore,
      'users',
      this.uid,
      'todos',
      listId,
      'tasks',
    );
  }

  private taskDoc(taskId: string, listId = this.selectedListId) {
    return doc(
      this.firestore,
      'users',
      this.uid,
      'todos',
      listId,
      'tasks',
      taskId,
    );
  }

  loadLists(): void {
    const q = query(this.listsCollection(), orderBy('createdAt'));

    collectionData(q, { idField: 'id' }).subscribe((lists) => {
      this.listsSubject.next(lists as TaskList[]);

      if (lists.length > 0 && !this.selectedListSubject.value) {
        this.selectList(lists[0] as TaskList);
      }
    });
  }

  selectList(list: TaskList): void {
    this.selectedListSubject.next(list);

    this.loadTasks(list.id);
  }

  async createList(name: string): Promise<void> {
    await addDoc(this.listsCollection(), {
      name,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  async renameList(name: string): Promise<void> {
    await updateDoc(this.listDoc(), {
      name,
      updatedAt: serverTimestamp(),
    });
  }

  async deleteSelectedList(): Promise<void> {
    const snapshot = await getDocs(this.tasksCollection());

    await Promise.all(snapshot.docs.map((doc) => deleteDoc(doc.ref)));

    await deleteDoc(this.listDoc());

    this.selectedListSubject.next(null);
    this.tasksSubject.next([]);
  }

  loadTasks(listId: string): void {
    const q = query(this.tasksCollection(listId), orderBy('createdAt', 'desc'));

    collectionData(q, { idField: 'id' }).subscribe((tasks) =>
      this.tasksSubject.next(tasks as Task[]),
    );
  }

  async createTask(title: string): Promise<void> {
    await addDoc(this.tasksCollection(), {
      title,
      isCompleted: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  async setTaskCompletion(taskId: string, completed: boolean): Promise<void> {
    await updateDoc(this.taskDoc(taskId), {
      isCompleted: completed,
      updatedAt: serverTimestamp(),
    });
  }

  async deleteTask(taskId: string): Promise<void> {
    await deleteDoc(this.taskDoc(taskId));
  }
}
