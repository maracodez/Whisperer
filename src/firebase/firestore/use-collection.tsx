
'use client';

import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, Query, DocumentData, query } from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useCollection<T = DocumentData>(path: string | null) {
  const db = useFirestore();
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const colRef = useMemo(() => {
    if (!path) return null;
    return collection(db, path);
  }, [db, path]);

  useEffect(() => {
    if (!colRef) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      query(colRef),
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as T));
        setData(items);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [colRef]);

  return { data, loading, error };
}
