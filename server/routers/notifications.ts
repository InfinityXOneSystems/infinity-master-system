// Notification Router
// tRPC procedures for notification management

import { z } from 'zod';
import { protectedProcedure, router } from '../_core/trpc';
import { notifyOwner } from '../_core/notification';

export const notificationRouter = router({
  /**
   * Send notification to project owner
   */
  notifyOwner: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(1200),
        content: z.string().min(1).max(20000),
      })
    )
    .mutation(async ({ input }) => {
      const success = await notifyOwner({
        title: input.title,
        content: input.content,
      });
      return { success };
    }),

  /**
   * Test notification endpoint
   */
  test: protectedProcedure
    .mutation(async () => {
      const success = await notifyOwner({
        title: 'Test Notification',
        content: 'This is a test notification from your system.',
      });
      return { success, message: success ? 'Notification sent' : 'Failed to send notification' };
    }),
});

export default notificationRouter;
