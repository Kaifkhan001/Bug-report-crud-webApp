"use client"

import { ItemsType, Priority, Status } from "@/app/dashboard/page";
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


interface DataProps {
  items: ItemsType[];
  onDelete: (itemId: string) => void;
  onUpdate: (itemId: string, updatedData: Partial<ItemsType>) => void;
}

// little badge for the status
function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    'pending': 'bg-yellow-100 text-yellow-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    'completed': 'bg-green-100 text-green-800',
  }
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] || 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  )
}

// little badge for priority
function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    'low': 'bg-gray-100 text-gray-600',
    'meduim': 'bg-orange-100 text-orange-700',
    'high': 'bg-red-100 text-red-700',
  }
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[priority] || 'bg-gray-100 text-gray-600'}`}>
      {priority}
    </span>
  )
}


export default function Data({ items, onDelete, onUpdate }: DataProps) {
  // which item is currently being edited
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<ItemsType>>({});

  

  const startEdit = (item: ItemsType) => {
    setEditingId(item._id || null);
    setEditData({
      title: item.title,
      description: item.description,
      status: item.status,
      priority: item.priority,
      dueDate: item.dueDate,
    });
  }

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  }

  const saveEdit = (itemId: string) => {
    onUpdate(itemId, editData);
    setEditingId(null);
    setEditData({});
  }

  if(items.length == 0){
    return  (<div className="flex w-full max-w-2xl flex-col gap-6 min-h-[30vh] overflow-y-auto border border-gray-500 px-4 py-6 rounded-2xl items-center justify-center">
     <p className="text-muted-foreground">No bug reports yet. Add one above!</p>
    </div>)
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4 max-h-[65vh] overflow-y-auto border border-gray-500 px-4 py-6 rounded-2xl">
      <h2 className="font-bold text-2xl">Bug Reports ({items.length})</h2>
     {items.map((item, idx)  => {
      const isEditing = editingId === item._id;

      return (
        <Item key={item._id || idx} variant="outline" className="flex-col items-start gap-3 p-4">
        {isEditing ? (
          // Edit mode
          <div className="w-full flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-muted-foreground">Title</label>
              <Input
                value={editData.title || ''}
                onChange={(e) => setEditData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Bug title"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-muted-foreground">Description</label>
              <textarea
                value={editData.description || ''}
                onChange={(e) => setEditData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Description..."
                rows={3}
                className="w-full border border-input bg-background px-3 py-2 text-sm rounded-md resize-none outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="flex flex-col gap-1 flex-1 min-w-[120px]">
                <label className="text-xs font-medium text-muted-foreground">Status</label>
                <Select
                  value={editData.status}
                  onValueChange={(val) => setEditData((prev) => ({ ...prev, status: val as Status }))}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {['pending', 'in-progress', 'completed'].map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1 flex-1 min-w-[120px]">
                <label className="text-xs font-medium text-muted-foreground">Priority</label>
                <Select
                  value={editData.priority}
                  onValueChange={(val) => setEditData((prev) => ({ ...prev, priority: val as Priority }))}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {['low', 'meduim', 'high'].map((p) => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Button 
              className="hover:cursor-pointer"
              size="sm" onClick={() => saveEdit(item._id!)}>Save</Button>
              <Button 
              className="hover:cursor-pointer"
              size="sm" variant="outline" onClick={cancelEdit}>Cancel</Button>
            </div>
          </div>
        ) : (
          // View mode
          <>
            <ItemContent className="w-full">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <ItemTitle className="text-base">{item.title}</ItemTitle>
                <div className="flex gap-2 items-center flex-wrap">
                  <StatusBadge status={item.status} />
                  <PriorityBadge priority={item.priority} />
                </div>
              </div>
              <ItemDescription>
                {item.description}
              </ItemDescription>
              {item.dueDate && (
                <p className="text-xs text-muted-foreground mt-1">
                  Due: {new Date(item.dueDate).toLocaleDateString()}
                </p>
              )}
            </ItemContent>
            <ItemActions className="w-full justify-end">
              <Button 
              className="hover:cursor-pointer"
              variant="outline" 
              size="sm" 
              onClick={() => startEdit(item)}>
                Edit
              </Button>
              <Button 
                variant="destructive" 
                className="hover:cursor-pointer"
                size="sm" 
                onClick={() => onDelete(item._id!)}
              >
                Delete
              </Button>
            </ItemActions>
          </>
        )}
      </Item>
      )
     }) }
    </div>
  )
}
