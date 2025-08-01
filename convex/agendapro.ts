import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const  getAgendapro = query({
    handler: async (ctx) => {
      const agendapro =  await ctx.db.query("agendapro").order("desc").collect();
      return agendapro;
    }
});

export const addAgendapro = mutation({
    args: {text:v.string()},
    handler: async (ctx,args) => {
     const agendaproId =  await ctx.db.insert("agendapro", {
           text: args.text,
           isCompleted: false,
        });
        return agendaproId;
    },
});

export const toggleAgendapro = mutation({
 args: {id:v.id("agendapro")},
 handler:async(ctx,args) => {
   const agendapro =  await ctx.db.get(args.id)
   if(!agendapro) throw new ConvexError( "agendapro not found")

    await ctx.db.patch(args.id,{
        isCompleted: !agendapro.isCompleted
    })
 },
});

export const deleteAgendapro = mutation({
    args: { id: v.id("agendapro")},
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});

export const updateAgendapro = mutation({
    args: {
        id:v.id("agendapro"),
        text: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.id, {
            text: args.text,
        });
    },
});

export const clearAllAgendapro = mutation({
  handler: async (ctx) => {
    const agendapro = await ctx.db.query("agendapro").collect();

    // Delete all agendapro
    for (const todo of agendapro) {
      await ctx.db.delete(todo._id);
    }

    return { deletedCount: agendapro.length };
  },
});