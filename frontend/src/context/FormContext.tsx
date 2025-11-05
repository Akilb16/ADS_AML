import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';
import { useEffect } from 'react';
import { submissionLock } from '../utils/submissionLock';
import { convertFilesToBase64, convertBase64ToFiles } from '../utils/fileUtils';

export interface FormSubmission {
  id: string;
  type: 'kyc' | 'risk' | 'cra';
  clientType: 'individual' | 'corporate';
  category: string;
  clientName: string;
  data: any;
  riskScore?: number;
  submittedAt: string;
  userId: string;
}

interface FormContextType {
  submissions: FormSubmission[];
  addSubmission: (submission: Omit<FormSubmission, 'id' | 'submittedAt'>) => Promise<FormSubmission>;
  updateSubmission: (id: string, updatedData: Partial<FormSubmission>) => Promise<FormSubmission>;
  getSubmission: (id: string) => FormSubmission | undefined;
  loading: boolean;
  refreshSubmissions: () => Promise<void>;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};

export const FormProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Load submissions from Supabase
  const loadSubmissions = async () => {
    if (!user) {
      setSubmissions([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('form_submissions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading submissions:', error);
        setSubmissions([]);
        return;
      }

      const formattedSubmissions: FormSubmission[] = (data || []).map(item => ({
        id: item.id,
        type: item.type,
        clientType: item.client_type,
        category: item.category,
        clientName: item.client_name,
        data: convertBase64ToFiles(item.form_data),
        riskScore: item.risk_score,
        submittedAt: item.created_at,
        userId: item.user_id,
      }));

      setSubmissions(formattedSubmissions);
    } catch (error) {
      console.error('Error loading submissions:', error);
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  // Load submissions when user changes
  useEffect(() => {
    loadSubmissions();
  }, [user]);

  const refreshSubmissions = async () => {
    await loadSubmissions();
  };

  const addSubmission = async (submission: Omit<FormSubmission, 'id' | 'submittedAt' | 'userId'>): Promise<FormSubmission> => {
    if (!user) {
      throw new Error('User not authenticated');
    }

    // Create ultra-unique lock key
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    const userPart = user.id.substring(0, 8);
    const clientPart = submission.clientName.replace(/\s+/g, '').toLowerCase().substring(0, 10);
    const lockKey = `${userPart}-${submission.type}-${clientPart}-${timestamp}-${random}`;
    
    console.log('🎯 NUCLEAR SUBMISSION ATTEMPT:', {
      lockKey,
      clientName: submission.clientName,
      type: submission.type,
      timestamp: new Date().toISOString(),
      debugInfo: submissionLock.getDebugInfo()
    });

    // NUCLEAR OPTION: Check if globally locked
    if (submissionLock.isGloballyLocked()) {
      console.log('🚫 GLOBALLY LOCKED - SUBMISSION BLOCKED');
      throw new Error('System is currently processing a submission. Please wait.');
    }

    // Try to acquire lock - FAIL IMMEDIATELY if not possible
    if (!submissionLock.lock(lockKey)) {
      console.log('🚫 LOCK ACQUISITION FAILED - SUBMISSION BLOCKED');
      throw new Error('Submission already in progress or completed');
    }

    let insertedData: any = null;

    try {
      console.log('🚀 NUCLEAR SUBMISSION STARTING:', lockKey);
      
      // Double-check lock before database operation
      if (!submissionLock.isLocked(lockKey)) {
        throw new Error('Lock was lost during submission');
      }

      // Convert File objects to base64 for database storage
      const convertedData = await convertFilesToBase64(submission.data);

      const insertData = {
        type: submission.type,
        client_type: submission.clientType,
        category: submission.category,
        client_name: submission.clientName,
        form_data: convertedData,
        risk_score: submission.riskScore || null,
        user_id: user.id,
      };

      console.log('📝 INSERT DATA PREPARED:', { 
        type: insertData.type, 
        client_name: insertData.client_name,
        lockKey 
      });

      // SINGLE DATABASE OPERATION - NO RETRIES
      const { data, error } = await supabase
        .from('form_submissions')
        .insert(insertData)
        .select()
        .single();

      if (error) {
        console.error('❌ DATABASE ERROR:', error);
        throw new Error(`Database error: ${error.message}`);
      }

      if (!data) {
        console.error('❌ NO DATA RETURNED');
        throw new Error('No data returned from database');
      }

      insertedData = data;
      console.log('✅ DATABASE INSERT SUCCESSFUL:', data.id);
      
      // Mark as permanently submitted
      submissionLock.markAsSubmitted(lockKey);
      
      const newSubmission: FormSubmission = {
        id: data.id,
        type: data.type,
        clientType: data.client_type,
        category: data.category,
        clientName: data.client_name,
        data: convertBase64ToFiles(data.form_data),
        riskScore: data.risk_score,
        submittedAt: data.created_at,
        userId: data.user_id,
      };

      // Update local state
      setSubmissions(prev => [newSubmission, ...prev]);
      
      console.log('🎉 NUCLEAR SUBMISSION COMPLETED:', newSubmission.id);
      return newSubmission;
      
    } catch (error) {
      console.error('❌ NUCLEAR SUBMISSION ERROR:', error);
      
      // Only unlock on error, don't mark as submitted
      submissionLock.unlock(lockKey);
      
      throw error;
    }
  };

  const updateSubmission = async (id: string, updatedData: Partial<FormSubmission>) => {
    if (!user) {
      throw new Error('User not authenticated');
    }

    try {
      // Convert File objects to base64 for database storage
      const convertedData = await convertFilesToBase64(updatedData.data || {});

      const { data, error } = await supabase
        .from('form_submissions')
        .update({
          client_name: updatedData.clientName,
          form_data: convertedData,
          risk_score: updatedData.riskScore,
        })
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) {
        throw error;
      }
      
      const updatedSubmission: FormSubmission = {
        id: data.id,
        type: data.type,
        clientType: data.client_type,
        category: data.category,
        clientName: data.client_name,
        data: convertBase64ToFiles(data.form_data),
        riskScore: data.risk_score,
        submittedAt: data.created_at,
        userId: data.user_id,
      };

      setSubmissions(prev => prev.map(sub => sub.id === id ? updatedSubmission : sub));
      
      return updatedSubmission;
    } catch (error) {
      console.error('Error updating submission:', error);
      throw error;
    }
  };

  const getSubmission = (id: string) => {
    return submissions.find(submission => submission.id === id);
  };

  return (
    <FormContext.Provider value={{ submissions, addSubmission, updateSubmission, getSubmission, loading, refreshSubmissions }}>
      {children}
    </FormContext.Provider>
  );
};