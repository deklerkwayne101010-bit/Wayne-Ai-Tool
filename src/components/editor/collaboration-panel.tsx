"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Users,
  UserPlus,
  CheckCircle,
  Clock,
  Send,
  X,
  MapPin
} from "lucide-react";
import {
  CollaborationComment,
  CollaborationSession,
  CollaborationPanelProps
} from "@/types/editor";

export function CollaborationPanel({
  comments,
  session,
  onAddComment,
  onResolveComment,
  onStartSession,
  onEndSession
}: CollaborationPanelProps) {
  const [newComment, setNewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'comments' | 'session'>('comments');
  const [commentPosition, setCommentPosition] = useState<{ x: number; y: number } | null>(null);

  // Mock current user - in real app, this would come from auth
  const currentUser = {
    id: 'user-1',
    name: 'John Doe',
    avatar: '👤'
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Omit<CollaborationComment, 'id' | 'timestamp'> = {
      userId: currentUser.id,
      userName: currentUser.name,
      content: newComment,
      layerId: undefined, // Could be set based on selected layer
      position: commentPosition || undefined,
      resolved: false
    };

    onAddComment(comment);
    setNewComment('');
    setCommentPosition(null);
  };

  const unresolvedComments = comments.filter(comment => !comment.resolved);
  const resolvedComments = comments.filter(comment => comment.resolved);

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="h-full flex flex-col bg-white border-l border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" />
            Collaboration
          </h3>
          {session?.isActive && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live Session
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('comments')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'comments'
              ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Comments
          {unresolvedComments.length > 0 && (
            <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
              {unresolvedComments.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('session')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'session'
              ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Users className="w-4 h-4" />
          Session
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'comments' ? (
          <div className="p-4 space-y-4">
            {/* Add Comment */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">{currentUser.avatar}</span>
                <span className="text-sm font-medium">{currentUser.name}</span>
              </div>
              <div className="space-y-2">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  rows={3}
                />
                {commentPosition && (
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <MapPin className="w-3 h-3" />
                    Position: {commentPosition.x}, {commentPosition.y}
                    <button
                      onClick={() => setCommentPosition(null)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
                <div className="flex justify-end">
                  <button
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Post Comment
                  </button>
                </div>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No comments yet</p>
                  <p className="text-sm">Start a conversation about this design</p>
                </div>
              ) : (
                <>
                  {/* Unresolved Comments */}
                  {unresolvedComments.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Open Comments ({unresolvedComments.length})
                      </h4>
                      {unresolvedComments.map((comment) => (
                        <div key={comment.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm">👤</span>
                              <span className="text-sm font-medium">{comment.userName}</span>
                              <span className="text-xs text-gray-500">
                                {formatTimestamp(comment.timestamp)}
                              </span>
                            </div>
                            <button
                              onClick={() => onResolveComment(comment.id)}
                              className="text-green-500 hover:text-green-700 p-1"
                              title="Mark as resolved"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm text-gray-700">{comment.content}</p>
                          {comment.position && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                              <MapPin className="w-3 h-3" />
                              Position: {comment.position.x}, {comment.position.y}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Resolved Comments */}
                  {resolvedComments.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Resolved Comments ({resolvedComments.length})
                      </h4>
                      {resolvedComments.map((comment) => (
                        <div key={comment.id} className="border border-green-200 bg-green-50 rounded-lg p-3 opacity-75">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm">👤</span>
                              <span className="text-sm font-medium">{comment.userName}</span>
                              <span className="text-xs text-gray-500">
                                {formatTimestamp(comment.timestamp)}
                              </span>
                            </div>
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          </div>
                          <p className="text-sm text-gray-700">{comment.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {/* Session Management */}
            {!session?.isActive ? (
              <div className="text-center py-8">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Start a Collaboration Session</h4>
                <p className="text-gray-600 mb-6">
                  Invite team members to collaborate on this design in real-time
                </p>
                <button
                  onClick={onStartSession}
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2 mx-auto"
                >
                  <UserPlus className="w-4 h-4" />
                  Start Session
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="font-semibold text-green-900">Session Active</span>
                    </div>
                    <button
                      onClick={onEndSession}
                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition-colors"
                    >
                      End Session
                    </button>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-green-800">
                      <strong>Session:</strong> {session.name}
                    </p>
                    <p className="text-sm text-green-800">
                      <strong>Participants:</strong> {session.participants.length}
                    </p>
                    <p className="text-sm text-green-800">
                      <strong>Started:</strong> {new Date(session.lastActivity).toLocaleTimeString()}
                    </p>
                  </div>
                </div>

                {/* Participants List */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Participants</h4>
                  <div className="space-y-2">
                    {session.participants.map((participantId, index) => (
                      <div key={participantId} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                        <span className="text-lg">👤</span>
                        <div>
                          <p className="text-sm font-medium">Participant {index + 1}</p>
                          <p className="text-xs text-gray-500">Active now</p>
                        </div>
                        <div className="ml-auto">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Session Actions */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-900">Session Actions</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
                      <div className="font-medium text-sm">Invite More People</div>
                      <div className="text-xs text-gray-600">Share session link</div>
                    </button>
                    <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
                      <div className="font-medium text-sm">View Session History</div>
                      <div className="text-xs text-gray-600">See all changes made</div>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}