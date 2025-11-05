// Global submission lock system to prevent duplicate submissions
class SubmissionLock {
  private globalLock = false;
  private activeLocks = new Set<string>();
  private submittedKeys = new Set<string>();
  private lockTimeouts = new Map<string, NodeJS.Timeout>();

  // Check if system is globally locked
  isGloballyLocked(): boolean {
    return this.globalLock;
  }

  // Acquire a lock for a specific key
  lock(key: string): boolean {
    if (this.globalLock || this.activeLocks.has(key) || this.submittedKeys.has(key)) {
      return false;
    }

    this.globalLock = true;
    this.activeLocks.add(key);

    // Auto-unlock after 60 seconds to prevent permanent locks
    const timeout = setTimeout(() => {
      this.unlock(key);
    }, 60000);

    this.lockTimeouts.set(key, timeout);
    return true;
  }

  // Release a lock
  unlock(key: string): void {
    this.activeLocks.delete(key);
    this.globalLock = false;

    const timeout = this.lockTimeouts.get(key);
    if (timeout) {
      clearTimeout(timeout);
      this.lockTimeouts.delete(key);
    }
  }

  // Mark a submission as permanently submitted
  markAsSubmitted(key: string): void {
    this.submittedKeys.add(key);
    this.unlock(key); // Release the lock but keep it marked as submitted
  }

  // Check if a specific key is locked
  isLocked(key: string): boolean {
    return this.activeLocks.has(key);
  }

  // Check if a key has been submitted
  isSubmitted(key: string): boolean {
    return this.submittedKeys.has(key);
  }

  // Get debug information
  getDebugInfo(): object {
    return {
      globalLock: this.globalLock,
      activeLocks: Array.from(this.activeLocks),
      submittedKeys: Array.from(this.submittedKeys),
      lockTimeouts: this.lockTimeouts.size
    };
  }

  // Clear all locks (for testing/debugging)
  clearAll(): void {
    this.globalLock = false;
    this.activeLocks.clear();
    this.submittedKeys.clear();
    this.lockTimeouts.forEach(timeout => clearTimeout(timeout));
    this.lockTimeouts.clear();
  }
}

// Export singleton instance
export const submissionLock = new SubmissionLock();