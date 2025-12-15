export type TaskType = 'trabajo' | 'casa' | 'negocios';


export interface Task {
id: string;
title: string;
description: string;
type: TaskType;
completed: boolean;
}

