import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  getUserMemory,
  updateUserMemory,
  extractUserInsights,
  addProactiveTrigger,
  getProactiveTriggers,
  type ProactiveTrigger,
} from "./VisionCortexService";

// Mock the LLM module
vi.mock("../_core/llm", () => ({
  invokeLLM: vi.fn().mockResolvedValue({
    choices: [
      {
        message: {
          content: "I understand. I'm here to help you achieve your goals.",
        },
      },
    ],
  }),
}));

describe("VisionCortexService", () => {
  describe("getUserMemory", () => {
    it("should create new memory for new user", () => {
      const userId = 99999; // Use unique ID to avoid conflicts
      const memory = getUserMemory(userId);

      expect(memory).toBeDefined();
      expect(memory.userId).toBe(userId);
      expect(memory.conversationHistory).toEqual([]);
      expect(memory.userProfile).toEqual({});
      expect(memory.insights).toEqual([]);
    });

    it("should return existing memory for returning user", () => {
      const userId = 99998;
      const memory1 = getUserMemory(userId);
      memory1.userProfile.name = "Test User";

      const memory2 = getUserMemory(userId);
      expect(memory2.userProfile.name).toBe("Test User");
    });
  });

  describe("updateUserMemory", () => {
    it("should add user message to conversation history", () => {
      const userId = 99997;
      updateUserMemory(userId, "user", "Hello Vision Cortex");

      const memory = getUserMemory(userId);
      expect(memory.conversationHistory.length).toBe(1);
      expect(memory.conversationHistory[0].role).toBe("user");
      expect(memory.conversationHistory[0].content).toBe("Hello Vision Cortex");
    });

    it("should add assistant message to conversation history", () => {
      const userId = 99996;
      updateUserMemory(userId, "assistant", "Hello! How can I help you?");

      const memory = getUserMemory(userId);
      expect(memory.conversationHistory.length).toBe(1);
      expect(memory.conversationHistory[0].role).toBe("assistant");
    });

    it("should update lastInteraction timestamp", () => {
      const userId = 99995;
      const before = new Date();
      updateUserMemory(userId, "user", "Test message");
      const memory = getUserMemory(userId);

      expect(memory.lastInteraction.getTime()).toBeGreaterThanOrEqual(
        before.getTime()
      );
    });

    it("should keep only last 50 messages", () => {
      const userId = 99994;
      // Add 55 messages
      for (let i = 0; i < 55; i++) {
        updateUserMemory(userId, "user", `Message ${i}`);
      }

      const memory = getUserMemory(userId);
      expect(memory.conversationHistory.length).toBe(50);
      expect(memory.conversationHistory[0].content).toBe("Message 5");
      expect(memory.conversationHistory[49].content).toBe("Message 54");
    });
  });

  describe("extractUserInsights", () => {
    it("should extract goals from user message", () => {
      const userId = 99993;
      extractUserInsights(userId, "I want to build a successful real estate business");

      const memory = getUserMemory(userId);
      expect(memory.userProfile.goals).toBeDefined();
      expect(memory.userProfile.goals!.length).toBeGreaterThan(0);
    });

    it("should extract interests from user message", () => {
      const userId = 99992;
      extractUserInsights(userId, "I am interested in AI and automation");

      const memory = getUserMemory(userId);
      expect(memory.userProfile.interests).toBeDefined();
      expect(memory.userProfile.interests!.length).toBeGreaterThan(0);
    });
  });

  describe("Proactive Triggers", () => {
    it("should add trigger for user", () => {
      const userId = 99991;
      const trigger: ProactiveTrigger = {
        type: "lead_found",
        userId,
        data: { leadName: "Test Lead", score: 85 },
        priority: "high",
        createdAt: new Date(),
      };

      addProactiveTrigger(trigger);
      const triggers = getProactiveTriggers(userId);

      expect(triggers.length).toBe(1);
      expect(triggers[0].type).toBe("lead_found");
      expect(triggers[0].priority).toBe("high");
    });

    it("should clear triggers after retrieval", () => {
      const userId = 99990;
      const trigger: ProactiveTrigger = {
        type: "news_alert",
        userId,
        data: { headline: "Market Update" },
        priority: "medium",
        createdAt: new Date(),
      };

      addProactiveTrigger(trigger);
      getProactiveTriggers(userId); // First retrieval
      const triggers = getProactiveTriggers(userId); // Second retrieval

      expect(triggers.length).toBe(0);
    });

    it("should support all trigger types", () => {
      const userId = 99989;
      const triggerTypes = [
        "stock_change",
        "news_alert",
        "goal_reminder",
        "lead_found",
        "prediction_update",
        "daily_briefing",
        "milestone_achieved",
      ] as const;

      triggerTypes.forEach((type, index) => {
        addProactiveTrigger({
          type,
          userId: userId - index,
          data: {},
          priority: "low",
          createdAt: new Date(),
        });
      });

      // Verify each was added
      triggerTypes.forEach((type, index) => {
        const triggers = getProactiveTriggers(userId - index);
        expect(triggers[0].type).toBe(type);
      });
    });
  });
});
