/**
 * Workflow Routers - CRM, Calendar, Google Keep Integration
 * 
 * Complete lead workflow with Echo orchestration:
 * 1. Lead Scraper → CRM
 * 2. CRM → Calendar (auto-schedule follow-ups)
 * 3. CRM → Google Keep (auto-create notes)
 * 4. Echo orchestrates the entire workflow
 */

import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";
import { leads, calendarEvents, keepNotes, workflowLogs, workflowSettings } from "../../drizzle/schema";
import { eq, and, desc } from "drizzle-orm";
import EchoService from "../services/EchoService";

// ============================================================================
// CRM (Leads) Router
// ============================================================================

export const crmRouter = router({
  // Create a new lead
  create: protectedProcedure
    .input(z.object({
      name: z.string(),
      company: z.string().optional(),
      title: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      source: z.string().optional(),
      industry: z.string().optional(),
      location: z.string().optional(),
      notes: z.string().optional(),
      score: z.number().min(0).max(100).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [lead] = await db.insert(leads).values({
        ...input,
        userId: ctx.user.id,
      }).returning();
      
      // Log workflow action
      await db.insert(workflowLogs).values({
        userId: ctx.user.id,
        leadId: lead.id,
        action: 'create_lead',
        status: 'completed',
        mode: 'manual',
        input: JSON.stringify(input),
        output: JSON.stringify(lead),
        duration: 0,
        completedAt: new Date(),
      });
      
      return lead;
    }),

  // List all leads for the user
  list: protectedProcedure
    .input(z.object({
      status: z.enum(["new", "contacted", "qualified", "proposal", "negotiation", "closed_won", "closed_lost"]).optional(),
      industry: z.string().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [eq(leads.userId, ctx.user.id)];
      
      if (input?.status) {
        conditions.push(eq(leads.status, input.status));
      }
      if (input?.industry) {
        conditions.push(eq(leads.industry, input.industry));
      }
      
      return await db.select().from(leads)
        .where(and(...conditions))
        .orderBy(desc(leads.createdAt));
    }),

  // Update a lead
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      company: z.string().optional(),
      title: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      status: z.enum(["new", "contacted", "qualified", "proposal", "negotiation", "closed_won", "closed_lost"]).optional(),
      notes: z.string().optional(),
      score: z.number().min(0).max(100).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...updates } = input;
      
      const [lead] = await db.update(leads)
        .set(updates)
        .where(and(eq(leads.id, id), eq(leads.userId, ctx.user.id)))
        .returning();
      
      if (!lead) {
        throw new Error('Lead not found or unauthorized');
      }
      
      return lead;
    }),

  // Delete a lead
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await db.delete(leads)
        .where(and(eq(leads.id, input.id), eq(leads.userId, ctx.user.id)));
      
      return { success: true };
    }),

  // Get a single lead by ID
  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const [lead] = await db.select().from(leads)
        .where(and(eq(leads.id, input.id), eq(leads.userId, ctx.user.id)));
      
      if (!lead) {
        throw new Error('Lead not found');
      }
      
      return lead;
    }),
});

// ============================================================================
// Calendar Router
// ============================================================================

export const calendarRouter = router({
  // Create a calendar event
  createEvent: protectedProcedure
    .input(z.object({
      leadId: z.number().optional(),
      title: z.string(),
      description: z.string().optional(),
      startTime: z.string(), // ISO 8601 timestamp
      endTime: z.string(), // ISO 8601 timestamp
      location: z.string().optional(),
      reminderMinutes: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [event] = await db.insert(calendarEvents).values({
        ...input,
        userId: ctx.user.id,
        startTime: new Date(input.startTime),
        endTime: new Date(input.endTime),
      }).returning();
      
      // TODO: Sync with Google Calendar API
      
      // Log workflow action
      await db.insert(workflowLogs).values({
        userId: ctx.user.id,
        leadId: input.leadId,
        action: 'create_calendar_event',
        status: 'completed',
        mode: 'manual',
        input: JSON.stringify(input),
        output: JSON.stringify(event),
        duration: 0,
        completedAt: new Date(),
      });
      
      return event;
    }),

  // List calendar events
  listEvents: protectedProcedure
    .input(z.object({
      leadId: z.number().optional(),
      status: z.enum(["scheduled", "completed", "cancelled"]).optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [eq(calendarEvents.userId, ctx.user.id)];
      
      if (input?.leadId) {
        conditions.push(eq(calendarEvents.leadId, input.leadId));
      }
      if (input?.status) {
        conditions.push(eq(calendarEvents.status, input.status));
      }
      
      return await db.select().from(calendarEvents)
        .where(and(...conditions))
        .orderBy(desc(calendarEvents.startTime));
    }),

  // Update calendar event
  updateEvent: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      startTime: z.string().optional(),
      endTime: z.string().optional(),
      status: z.enum(["scheduled", "completed", "cancelled"]).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...updates } = input;
      
      const updateData: any = { ...updates };
      if (updates.startTime) updateData.startTime = new Date(updates.startTime);
      if (updates.endTime) updateData.endTime = new Date(updates.endTime);
      
      const [event] = await db.update(calendarEvents)
        .set(updateData)
        .where(and(eq(calendarEvents.id, id), eq(calendarEvents.userId, ctx.user.id)))
        .returning();
      
      if (!event) {
        throw new Error('Event not found or unauthorized');
      }
      
      return event;
    }),

  // Delete calendar event
  deleteEvent: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await db.delete(calendarEvents)
        .where(and(eq(calendarEvents.id, input.id), eq(calendarEvents.userId, ctx.user.id)));
      
      return { success: true };
    }),
});

// ============================================================================
// Google Keep Router
// ============================================================================

export const keepRouter = router({
  // Create a Keep note
  createNote: protectedProcedure
    .input(z.object({
      leadId: z.number().optional(),
      title: z.string(),
      content: z.string(),
      color: z.string().optional(),
      pinned: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [note] = await db.insert(keepNotes).values({
        ...input,
        userId: ctx.user.id,
        pinned: input.pinned ? 1 : 0,
      }).returning();
      
      // TODO: Sync with Google Keep API
      
      // Log workflow action
      await db.insert(workflowLogs).values({
        userId: ctx.user.id,
        leadId: input.leadId,
        action: 'create_keep_note',
        status: 'completed',
        mode: 'manual',
        input: JSON.stringify(input),
        output: JSON.stringify(note),
        duration: 0,
        completedAt: new Date(),
      });
      
      return note;
    }),

  // List Keep notes
  listNotes: protectedProcedure
    .input(z.object({
      leadId: z.number().optional(),
      archived: z.boolean().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [eq(keepNotes.userId, ctx.user.id)];
      
      if (input?.leadId) {
        conditions.push(eq(keepNotes.leadId, input.leadId));
      }
      if (input?.archived !== undefined) {
        conditions.push(eq(keepNotes.archived, input.archived ? 1 : 0));
      }
      
      return await db.select().from(keepNotes)
        .where(and(...conditions))
        .orderBy(desc(keepNotes.createdAt));
    }),

  // Update Keep note
  updateNote: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      content: z.string().optional(),
      color: z.string().optional(),
      pinned: z.boolean().optional(),
      archived: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...updates } = input;
      
      const updateData: any = { ...updates };
      if (updates.pinned !== undefined) updateData.pinned = updates.pinned ? 1 : 0;
      if (updates.archived !== undefined) updateData.archived = updates.archived ? 1 : 0;
      
      const [note] = await db.update(keepNotes)
        .set(updateData)
        .where(and(eq(keepNotes.id, id), eq(keepNotes.userId, ctx.user.id)))
        .returning();
      
      if (!note) {
        throw new Error('Note not found or unauthorized');
      }
      
      return note;
    }),

  // Delete Keep note
  deleteNote: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await db.delete(keepNotes)
        .where(and(eq(keepNotes.id, input.id), eq(keepNotes.userId, ctx.user.id)));
      
      return { success: true };
    }),
});

// ============================================================================
// Workflow Orchestration Router (Echo)
// ============================================================================

export const workflowRouter = router({
  // Get user workflow settings
  getSettings: protectedProcedure
    .query(async ({ ctx }) => {
      const [settings] = await db.select().from(workflowSettings)
        .where(eq(workflowSettings.userId, ctx.user.id));
      
      if (!settings) {
        // Create default settings
        const [newSettings] = await db.insert(workflowSettings).values({
          userId: ctx.user.id,
        }).returning();
        return newSettings;
      }
      
      return settings;
    }),

  // Update workflow settings
  updateSettings: protectedProcedure
    .input(z.object({
      mode: z.enum(["auto", "hybrid", "manual"]).optional(),
      autoScheduleFollowups: z.boolean().optional(),
      autoCreateNotes: z.boolean().optional(),
      syncGoogleCalendar: z.boolean().optional(),
      syncGoogleKeep: z.boolean().optional(),
      defaultFollowupDays: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const updateData: any = { ...input };
      if (input.autoScheduleFollowups !== undefined) updateData.autoScheduleFollowups = input.autoScheduleFollowups ? 1 : 0;
      if (input.autoCreateNotes !== undefined) updateData.autoCreateNotes = input.autoCreateNotes ? 1 : 0;
      if (input.syncGoogleCalendar !== undefined) updateData.syncGoogleCalendar = input.syncGoogleCalendar ? 1 : 0;
      if (input.syncGoogleKeep !== undefined) updateData.syncGoogleKeep = input.syncGoogleKeep ? 1 : 0;
      
      const [settings] = await db.update(workflowSettings)
        .set(updateData)
        .where(eq(workflowSettings.userId, ctx.user.id))
        .returning();
      
      return settings;
    }),

  // Orchestrate full workflow: Lead → CRM → Calendar → Keep
  orchestrate: protectedProcedure
    .input(z.object({
      leadData: z.object({
        name: z.string(),
        company: z.string().optional(),
        title: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        source: z.string().optional(),
        industry: z.string().optional(),
        location: z.string().optional(),
      }),
      mode: z.enum(["auto", "hybrid", "manual"]).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const startTime = Date.now();
      const results: any = {};
      
      // Get user settings
      const [settings] = await db.select().from(workflowSettings)
        .where(eq(workflowSettings.userId, ctx.user.id));
      
      const mode = input.mode || settings?.mode || 'hybrid';
      
      try {
        // Step 1: Create lead in CRM
        const [lead] = await db.insert(leads).values({
          ...input.leadData,
          userId: ctx.user.id,
        }).returning();
        results.lead = lead;
        
        // Step 2: Auto-schedule follow-up (if enabled)
        if (settings?.autoScheduleFollowups) {
          const followupDate = new Date();
          followupDate.setDate(followupDate.getDate() + (settings.defaultFollowupDays || 3));
          
          const [event] = await db.insert(calendarEvents).values({
            userId: ctx.user.id,
            leadId: lead.id,
            title: `Follow up with ${lead.name}`,
            description: `Follow up call/email with ${lead.name} from ${lead.company || 'N/A'}`,
            startTime: followupDate,
            endTime: new Date(followupDate.getTime() + 30 * 60 * 1000), // 30 min duration
          }).returning();
          results.event = event;
        }
        
        // Step 3: Auto-create note (if enabled)
        if (settings?.autoCreateNotes) {
          const [note] = await db.insert(keepNotes).values({
            userId: ctx.user.id,
            leadId: lead.id,
            title: `Lead: ${lead.name}`,
            content: `New lead from ${lead.source || 'unknown source'}\n\nCompany: ${lead.company || 'N/A'}\nTitle: ${lead.title || 'N/A'}\nEmail: ${lead.email || 'N/A'}\nPhone: ${lead.phone || 'N/A'}\nIndustry: ${lead.industry || 'N/A'}\nLocation: ${lead.location || 'N/A'}`,
          }).returning();
          results.note = note;
        }
        
        // Log workflow execution
        await db.insert(workflowLogs).values({
          userId: ctx.user.id,
          leadId: lead.id,
          action: 'full_workflow_orchestration',
          status: 'completed',
          mode,
          input: JSON.stringify(input),
          output: JSON.stringify(results),
          duration: Date.now() - startTime,
          completedAt: new Date(),
        });
        
        return {
          success: true,
          mode,
          results,
        };
      } catch (error: any) {
        // Log failure
        await db.insert(workflowLogs).values({
          userId: ctx.user.id,
          action: 'full_workflow_orchestration',
          status: 'failed',
          mode,
          input: JSON.stringify(input),
          errorMessage: error.message,
          duration: Date.now() - startTime,
        });
        
        throw error;
      }
    }),

  // Get workflow logs
  getLogs: protectedProcedure
    .input(z.object({
      leadId: z.number().optional(),
      action: z.string().optional(),
      status: z.enum(["pending", "running", "completed", "failed"]).optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [eq(workflowLogs.userId, ctx.user.id)];
      
      if (input?.leadId) {
        conditions.push(eq(workflowLogs.leadId, input.leadId));
      }
      if (input?.action) {
        conditions.push(eq(workflowLogs.action, input.action));
      }
      if (input?.status) {
        conditions.push(eq(workflowLogs.status, input.status));
      }
      
      return await db.select().from(workflowLogs)
        .where(and(...conditions))
        .orderBy(desc(workflowLogs.createdAt))
        .limit(100);
    }),
});
